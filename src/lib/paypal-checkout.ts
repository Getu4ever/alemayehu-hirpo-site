import {
  createPrintfulOrderFromPaidCheckout,
  getPrintfulProduct,
  getPrintfulShippingRates,
  type PrintfulRecipient,
} from "@/lib/printful";

const CURRENCY = "EUR";

type PayPalOrder = {
  id: string;
  status: string;
  payer?: { email_address?: string; name?: { given_name?: string; surname?: string } };
  purchase_units?: Array<{
    custom_id?: string;
    amount?: { currency_code?: string; value?: string };
    payments?: { captures?: Array<{ status?: string; amount?: { currency_code?: string; value?: string } }> };
    shipping?: {
      name?: { full_name?: string };
      address?: {
        address_line_1?: string;
        address_line_2?: string;
        admin_area_2?: string;
        admin_area_1?: string;
        country_code?: string;
        postal_code?: string;
      };
    };
  }>;
};

export class PayPalCapturePendingError extends Error {}

export class PayPalRequestError extends Error {
  constructor(
    message: string,
    readonly issue?: string,
    readonly debugId?: string,
  ) {
    super(message);
  }
}

function paypalOrigin() {
  return process.env.PAYPAL_ENV?.trim().toLowerCase() === "live"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";
}

function paypalCredentials() {
  const clientId = (process.env.PAYPAL_CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "").trim();
  const secret = process.env.PAYPAL_CLIENT_SECRET?.trim() || "";
  if (!clientId || !secret) throw new Error("PayPal is not configured.");
  return { clientId, secret };
}

async function paypalAccessToken() {
  const { clientId, secret } = paypalCredentials();
  let lastError = "PayPal authentication failed.";
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(`${paypalOrigin()}/v1/oauth2/token`, {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(`${clientId}:${secret}`).toString("base64")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: "grant_type=client_credentials",
        cache: "no-store",
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && typeof data.access_token === "string") {
        return data.access_token as string;
      }
      lastError = `PayPal authentication failed (${response.status}).`;
      if (response.status < 500 && response.status !== 429) throw new Error(lastError);
    } catch (error) {
      lastError = error instanceof Error ? error.message : lastError;
      if (/\(4\d\d\)/.test(lastError) && !lastError.includes("(429)")) throw error;
    }
    if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 300 * 2 ** attempt));
  }
  throw new Error(lastError);
}

async function paypalRequest<T>(
  path: string,
  method: "GET" | "POST",
  body?: unknown,
  requestId?: string,
) {
  const token = await paypalAccessToken();
  const response = await fetch(`${paypalOrigin()}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(method === "POST" ? { "PayPal-Request-Id": requestId || crypto.randomUUID() } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errorData = data as {
      name?: string;
      message?: string;
      debug_id?: string;
      details?: Array<{ issue?: string; description?: string }>;
    };
    const detail = [
      errorData.name,
      errorData.message,
      errorData.details?.[0]?.issue,
      errorData.details?.[0]?.description,
      errorData.debug_id ? `debug ${errorData.debug_id}` : "",
    ].filter(Boolean).join(" — ");
    throw new PayPalRequestError(
      `PayPal request failed (${response.status})${detail ? `: ${detail}` : "."}`,
      errorData.details?.[0]?.issue,
      errorData.debug_id,
    );
  }
  return data as T;
}

export function isPayPalConfigured() {
  try {
    paypalCredentials();
    return Boolean(process.env.PRINTFUL_API_TOKEN?.trim() || process.env.PRINTFUL_API_KEY?.trim());
  } catch {
    return false;
  }
}

export async function createPayPalOrder(productId: string, syncVariantId: unknown) {
  const product = await getPrintfulProduct(productId, false);
  const variant = product?.variants.find((item) => item.id === Number(syncVariantId));
  if (!product || !variant || !Number.isSafeInteger(variant.priceCents) || variant.priceCents < 1) {
    throw new Error("This product variant is no longer available.");
  }

  const amount = (variant.priceCents / 100).toFixed(2);
  const order = await paypalRequest<PayPalOrder>("/v2/checkout/orders", "POST", {
    intent: "CAPTURE",
    purchase_units: [{
      custom_id: `${product.id}:${variant.id}`,
      description: `${product.title} — ${variant.name}`.slice(0, 127),
      amount: { currency_code: CURRENCY, value: amount },
    }],
    payment_source: {
      paypal: {
        experience_context: {
          shipping_preference: "GET_FROM_FILE",
          user_action: "PAY_NOW",
          payment_method_preference: "IMMEDIATE_PAYMENT_REQUIRED",
        },
      },
    },
  });
  if (!order.id) throw new Error("PayPal did not return an order ID.");
  return order.id;
}

export async function capturePayPalOrder(orderId: string) {
  if (!/^[A-Z0-9-]{10,40}$/i.test(orderId)) throw new Error("Invalid PayPal order ID.");
  const orderPath = `/v2/checkout/orders/${encodeURIComponent(orderId)}`;
  let captured = await paypalRequest<PayPalOrder>(orderPath, "GET");
  let purchase = captured.purchase_units?.[0];
  let capture = purchase?.payments?.captures?.[0];

  if (capture?.status === "PENDING") {
    throw new PayPalCapturePendingError("PayPal is still processing this payment.");
  }

  if (capture?.status !== "COMPLETED") {
    if (captured.status !== "APPROVED") {
      throw new Error(
        `PayPal payment is not complete (order: ${captured.status || "unknown"}; capture: ${capture?.status || "missing"}).`,
      );
    }

    let captureResponse: PayPalOrder | undefined;
    let captureError: unknown;
    try {
      captureResponse = await paypalRequest<PayPalOrder>(
        `${orderPath}/capture`,
        "POST",
        {},
        `ah_capture_${orderId}`,
      );
    } catch (error) {
      // Capture may have succeeded before the request failed; reload this same order.
      captureError = error;
    }

    try {
      // Read the authoritative order state because capture responses can omit payment details.
      captured = await paypalRequest<PayPalOrder>(orderPath, "GET");
    } catch (error) {
      if (!captureResponse) throw error;
      captured = captureResponse;
    }
    const fetchedCapture = captured.purchase_units?.[0]?.payments?.captures?.[0];
    const returnedCapture = captureResponse?.purchase_units?.[0]?.payments?.captures?.[0];
    if (!fetchedCapture && returnedCapture) {
      // PayPal can briefly return a stale GET immediately after a successful capture.
      captured = captureResponse!;
    }
    purchase = captured.purchase_units?.[0];
    capture = purchase?.payments?.captures?.[0];
    if (captured.status === "APPROVED" && !capture && captureError instanceof Error) {
      throw captureError;
    }
  }

  if (capture?.status === "PENDING") {
    throw new PayPalCapturePendingError("PayPal is still processing this payment.");
  }
  if (captured.status !== "COMPLETED" || capture?.status !== "COMPLETED") {
    throw new Error(
      `PayPal payment is not complete (order: ${captured.status || "unknown"}; capture: ${capture?.status || "missing"}).`,
    );
  }

  const [productId, variantIdString] = (purchase?.custom_id || "").split(":");
  const variantId = Number(variantIdString);
  const product = productId ? await getPrintfulProduct(productId, false) : null;
  const variant = product?.variants.find((item) => item.id === variantId);
  const amount = capture.amount;
  if (!product || !variant || amount?.currency_code !== CURRENCY ||
      Math.round(Number(amount.value) * 100) !== variant.priceCents) {
    throw new Error("The captured PayPal payment did not match the selected product.");
  }

  const ship = purchase?.shipping;
  const address = ship?.address;
  const recipientName = ship?.name?.full_name || [captured.payer?.name?.given_name, captured.payer?.name?.surname].filter(Boolean).join(" ");
  const recipient: PrintfulRecipient = {
    name: recipientName,
    email: captured.payer?.email_address || "",
    address1: address?.address_line_1 || "",
    address2: address?.address_line_2 || undefined,
    city: address?.admin_area_2 || "",
    state_code: address?.admin_area_1 || undefined,
    country_code: address?.country_code || "",
    zip: address?.postal_code || undefined,
  };
  if (!recipient.name || !recipient.email || !recipient.address1 || !recipient.city || !/^[A-Z]{2}$/.test(recipient.country_code)) {
    throw new Error("PayPal did not provide a complete shipping address.");
  }

  const rates = await getPrintfulShippingRates(recipient, variant, 1);
  const shipping = rates[0];
  if (!shipping) throw new Error("Printful has no shipping method for this address.");

  return createPrintfulOrderFromPaidCheckout({
    externalId: orderId,
    recipient,
    variant,
    quantity: 1,
    shipping,
    // Sandbox payments create drafts; live payments confirm the order for fulfillment.
    confirm: process.env.PAYPAL_ENV?.trim().toLowerCase() === "live",
  });
}
