import { NextResponse } from "next/server";
import {
  createStripeCheckoutSession,
  isCheckoutConfigured,
  quotePrintfulShipping,
} from "@/lib/stripe-checkout";
import { getPrintfulProduct } from "@/lib/printful";

export async function POST(request: Request) {
  if (!isCheckoutConfigured()) {
    return NextResponse.json({ error: "Secure checkout is not available yet." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const productId = typeof body.productId === "string" ? body.productId : "";
    const product = await getPrintfulProduct(productId, false);
    if (!product) {
      return NextResponse.json({ error: "This product is no longer available." }, { status: 404 });
    }

    const quote = await quotePrintfulShipping({
      product,
      syncVariantId: body.syncVariantId,
      quantity: body.quantity,
      recipient: body.recipient,
    });

    if (body.action === "quote") {
      return NextResponse.json({ rates: quote.rates });
    }
    if (body.action !== "session") {
      return NextResponse.json({ error: "Unsupported checkout action." }, { status: 400 });
    }

    const shippingRateId = typeof body.shippingRateId === "string" ? body.shippingRateId : "";
    const shipping = quote.rates.find((rate) => rate.id === shippingRateId);
    if (!shipping) {
      return NextResponse.json({ error: "That shipping option is no longer available. Please calculate shipping again." }, { status: 409 });
    }
    const shippingRateCents = Math.round(Number(shipping.rate) * 100);
    if (!Number.isSafeInteger(shippingRateCents) || shippingRateCents < 0) {
      return NextResponse.json({ error: "The shipping total could not be calculated." }, { status: 502 });
    }

    const session = await createStripeCheckoutSession({
      product,
      variant: quote.variant,
      quantity: quote.quantity,
      recipient: quote.recipient,
      shippingRateId: shipping.id,
      shippingRateName: shipping.name,
      shippingRateCents,
      origin: process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
        (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : new URL(request.url).origin),
    });
    if (!session.url) throw new Error("Stripe did not return a checkout URL.");
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[shop checkout]", error);
    const message = error instanceof Error ? error.message : "Unable to start checkout.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
