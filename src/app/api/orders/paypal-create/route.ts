import { NextResponse } from "next/server";
import { createPayPalOrder, isPayPalConfigured } from "@/lib/paypal-checkout";

export async function POST(request: Request) {
  if (!isPayPalConfigured()) {
    return NextResponse.json({ error: "PayPal checkout is not configured." }, { status: 503 });
  }
  try {
    const body = await request.json();
    const productId = typeof body.productId === "string" ? body.productId : "";
    const orderId = await createPayPalOrder(productId, body.syncVariantId);
    return NextResponse.json({ orderId });
  } catch (error) {
    console.error("[paypal order create]", error);
    return NextResponse.json({ error: "Could not start PayPal checkout." }, { status: 400 });
  }
}
