import {
  createPrintfulOrderFromPaidCheckout,
  getPrintfulProduct,
  getPrintfulShippingRates,
  type PrintfulRecipient,
  type PrintfulShopProduct,
  type PrintfulShopVariant,
} from "@/lib/printful";

const STRIPE_API = "https://api.stripe.com/v1";

type StripeCustomer = {
  id: string;
  email?: string | null;
  shipping?: {
    name?: string | null;
    phone?: string | null;
    address?: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      state?: string | null;
      country?: string | null;
      postal_code?: string | null;
    } | null;
  } | null;
};

export type StripeCheckoutSession = {
  id: string;
  url?: string | null;
  customer?: string | { id: string } | null;
  payment_status?: string;
  amount_total?: number | null;
  currency?: string | null;
  metadata?: Record<string, string>;
};

function stripeKey() {
  return process.env.STRIPE_SECRET_KEY?.trim() || "";
}

export function isCheckoutConfigured() {
  return Boolean(
    stripeKey() &&
      process.env.STRIPE_WEBHOOK_SECRET?.trim() &&
      process.env.PRINTFUL_API_KEY?.trim(),
  );
}

async function stripeFetch<T>(path: string, body?: URLSearchParams): Promise<T> {
  const key = stripeKey();
  if (!key) throw new Error("Secure checkout is not configured.");
  const response = await fetch(`${STRIPE_API}${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${key}`,
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body,
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = (data as { error?: { message?: string } }).error?.message;
    throw new Error(message || `Stripe request failed (${response.status}).`);
  }
  return data as T;
}

function validateRecipient(value: unknown): PrintfulRecipient | null {
  if (!value || typeof value !== "object") return null;
  const recipient = value as Record<string, unknown>;
  const fields = ["name", "email", "address1", "city", "country_code"] as const;
  if (fields.some((field) => typeof recipient[field] !== "string" || !String(recipient[field]).trim())) {
    return null;
  }
  const countryCode = String(recipient.country_code).trim().toUpperCase();
  const email = String(recipient.email).trim();
  if (!/^[A-Z]{2}$/.test(countryCode) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  const stateCode = typeof recipient.state_code === "string" ? recipient.state_code.trim() : "";
  if (["US", "CA", "AU"].includes(countryCode) && !stateCode) return null;
  return {
    name: String(recipient.name).trim().slice(0, 100),
    email: email.slice(0, 200),
    phone: typeof recipient.phone === "string" ? recipient.phone.trim().slice(0, 50) : undefined,
    address1: String(recipient.address1).trim().slice(0, 200),
    address2: typeof recipient.address2 === "string" ? recipient.address2.trim().slice(0, 200) : undefined,
    city: String(recipient.city).trim().slice(0, 100),
    state_code: stateCode || undefined,
    country_code: countryCode,
    zip: typeof recipient.zip === "string" ? recipient.zip.trim().slice(0, 30) : undefined,
  };
}

function getVariant(product: PrintfulShopProduct, id: unknown): PrintfulShopVariant | null {
  const variantId = Number(id);
  return Number.isInteger(variantId)
    ? product.variants.find((variant) => variant.id === variantId) ?? null
    : null;
}

export async function quotePrintfulShipping(input: {
  product: PrintfulShopProduct;
  syncVariantId: unknown;
  quantity: unknown;
  recipient: unknown;
}) {
  const variant = getVariant(input.product, input.syncVariantId);
  const quantity = Number(input.quantity);
  const recipient = validateRecipient(input.recipient);
  if (!variant || !recipient || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    throw new Error("Please check the product variant, quantity, and shipping address.");
  }
  const rates = await getPrintfulShippingRates(recipient, variant, quantity);
  return { variant, quantity, recipient, rates };
}

export async function createStripeCheckoutSession(input: {
  product: PrintfulShopProduct;
  variant: PrintfulShopVariant;
  quantity: number;
  recipient: PrintfulRecipient;
  shippingRateId: string;
  shippingRateName: string;
  shippingRateCents: number;
  origin: string;
}) {
  const customerBody = new URLSearchParams();
  customerBody.set("name", input.recipient.name);
  customerBody.set("email", input.recipient.email);
  if (input.recipient.phone) customerBody.set("phone", input.recipient.phone);
  customerBody.set("shipping[name]", input.recipient.name);
  if (input.recipient.phone) customerBody.set("shipping[phone]", input.recipient.phone);
  customerBody.set("shipping[address][line1]", input.recipient.address1);
  if (input.recipient.address2) customerBody.set("shipping[address][line2]", input.recipient.address2);
  customerBody.set("shipping[address][city]", input.recipient.city);
  if (input.recipient.state_code) customerBody.set("shipping[address][state]", input.recipient.state_code);
  customerBody.set("shipping[address][country]", input.recipient.country_code);
  if (input.recipient.zip) customerBody.set("shipping[address][postal_code]", input.recipient.zip);

  const customer = await stripeFetch<StripeCustomer>("/customers", customerBody);
  const sessionBody = new URLSearchParams();
  sessionBody.set("mode", "payment");
  sessionBody.set("payment_method_types[0]", "card");
  sessionBody.set("customer", customer.id);
  sessionBody.set("success_url", `${input.origin}/shop/success?session_id={CHECKOUT_SESSION_ID}`);
  sessionBody.set("cancel_url", `${input.origin}/shop/${input.product.id}?checkout=cancelled`);
  sessionBody.set("line_items[0][price_data][currency]", input.variant.currency.toLowerCase());
  sessionBody.set("line_items[0][price_data][unit_amount]", String(input.variant.priceCents));
  sessionBody.set("line_items[0][price_data][product_data][name]", `${input.product.title} — ${input.variant.name}`.slice(0, 250));
  sessionBody.set("line_items[0][quantity]", String(input.quantity));
  sessionBody.set("line_items[1][price_data][currency]", input.variant.currency.toLowerCase());
  sessionBody.set("line_items[1][price_data][unit_amount]", String(input.shippingRateCents));
  sessionBody.set("line_items[1][price_data][product_data][name]", `Shipping — ${input.shippingRateName}`.slice(0, 250));
  sessionBody.set("line_items[1][quantity]", "1");
  sessionBody.set("metadata[printful_product_id]", input.product.id);
  sessionBody.set("metadata[printful_sync_variant_id]", String(input.variant.id));
  sessionBody.set("metadata[printful_quantity]", String(input.quantity));
  sessionBody.set("metadata[printful_shipping_id]", input.shippingRateId);
  sessionBody.set("metadata[printful_shipping_name]", input.shippingRateName.slice(0, 200));
  sessionBody.set("metadata[printful_shipping_cents]", String(input.shippingRateCents));
  sessionBody.set("metadata[printful_retail_cents]", String(input.variant.priceCents));

  return stripeFetch<StripeCheckoutSession>("/checkout/sessions", sessionBody);
}

export async function getStripeCheckoutSession(sessionId: string) {
  if (!/^cs_(?:test_|live_)[a-zA-Z0-9]+$/.test(sessionId)) {
    throw new Error("Invalid checkout session.");
  }
  return stripeFetch<StripeCheckoutSession>(`/checkout/sessions/${encodeURIComponent(sessionId)}`);
}

async function getStripeCustomer(customerId: string) {
  return stripeFetch<StripeCustomer>(`/customers/${encodeURIComponent(customerId)}`);
}

export async function fulfillPaidCheckout(session: StripeCheckoutSession) {
  if (session.payment_status !== "paid") throw new Error("Payment is not complete.");
  const metadata = session.metadata ?? {};
  const productId = metadata.printful_product_id;
  const syncVariantId = Number(metadata.printful_sync_variant_id);
  const quantity = Number(metadata.printful_quantity);
  const shippingId = metadata.printful_shipping_id;
  const shippingName = metadata.printful_shipping_name;
  const shippingCents = Number(metadata.printful_shipping_cents);
  const retailCents = Number(metadata.printful_retail_cents);
  const customerId = typeof session.customer === "string" ? session.customer : session.customer?.id;
  if (!productId || !Number.isInteger(syncVariantId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 10 || !shippingId || !shippingName || !Number.isInteger(shippingCents) || shippingCents < 0 || !Number.isInteger(retailCents) || retailCents < 1 || !customerId) {
    throw new Error("The paid checkout is missing order details.");
  }

  const [product, customer] = await Promise.all([
    getPrintfulProduct(productId, false),
    getStripeCustomer(customerId),
  ]);
  const variant = product?.variants.find((item) => item.id === syncVariantId);
  const shippingAddress = customer.shipping?.address;
  const shippingNameOnCustomer = customer.shipping?.name;
  if (!product || !variant || !shippingAddress || !shippingNameOnCustomer || !shippingAddress.line1 || !shippingAddress.city || !shippingAddress.country) {
    throw new Error("The shipping address or Printful variant is unavailable.");
  }
  const expectedTotal = retailCents * quantity + shippingCents;
  if (session.amount_total !== undefined && session.amount_total !== expectedTotal) {
    throw new Error("Paid checkout total did not match the order.");
  }
  if (session.currency && session.currency.toLowerCase() !== variant.currency.toLowerCase()) {
    throw new Error("Paid checkout currency did not match the order.");
  }
  const paidVariant = { ...variant, priceCents: retailCents };

  return createPrintfulOrderFromPaidCheckout({
    externalId: session.id,
    variant: paidVariant,
    quantity,
    shipping: {
      id: shippingId,
      name: shippingName,
      rate: (shippingCents / 100).toFixed(2),
      currency: variant.currency,
    },
    recipient: {
      name: shippingNameOnCustomer,
      email: customer.email || "",
      phone: customer.shipping?.phone || undefined,
      address1: shippingAddress.line1,
      address2: shippingAddress.line2 || undefined,
      city: shippingAddress.city,
      state_code: shippingAddress.state || undefined,
      country_code: shippingAddress.country,
      zip: shippingAddress.postal_code || undefined,
    },
  });
}
