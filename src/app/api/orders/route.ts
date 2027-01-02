import { NextResponse } from "next/server";
import {
  fulfillPaidCheckout,
  getStripeCheckoutSession,
  isCheckoutConfigured,
} from "@/lib/stripe-checkout";

export async function POST(request: Request) {
  if (!isCheckoutConfigured()) {
    return NextResponse.json({ error: "Secure checkout is not available yet." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";
    if (!sessionId) {
      return NextResponse.json({ error: "A paid checkout session is required." }, { status: 400 });
    }
    const session = await getStripeCheckoutSession(sessionId);
    if (session.payment_status !== "paid") {
      return NextResponse.json({ error: "Payment has not completed." }, { status: 409 });
    }
    const order = await fulfillPaidCheckout(session);
    return NextResponse.json({ orderId: order.id, status: order.status });
  } catch (error) {
    console.error("[printful order create]", error);
    return NextResponse.json(
      { error: "Payment succeeded, but fulfillment is still processing. Please contact us if this message remains." },
      { status: 502 },
    );
  }
}
