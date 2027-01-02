import { NextResponse } from "next/server";
import {
  capturePayPalOrder,
  isPayPalConfigured,
  PayPalCapturePendingError,
  PayPalRequestError,
} from "@/lib/paypal-checkout";

export async function POST(request: Request) {
  if (!isPayPalConfigured()) {
    return NextResponse.json({ error: "PayPal checkout is not configured." }, { status: 503 });
  }
  try {
    const body = await request.json();
    const orderId = typeof body.orderId === "string" ? body.orderId : "";
    if (!orderId) return NextResponse.json({ error: "PayPal order ID is required." }, { status: 400 });
    const order = await capturePayPalOrder(orderId);
    return NextResponse.json({ orderId: order.id, status: order.status });
  } catch (error) {
    if (error instanceof PayPalCapturePendingError) {
      return NextResponse.json({ pending: true, message: error.message }, { status: 202 });
    }
    if (error instanceof PayPalRequestError && error.issue === "INSTRUMENT_DECLINED") {
      return NextResponse.json({
        paymentDeclined: true,
        restartCheckout: true,
        message: "PayPal declined this funding source. Choose another payment method.",
      }, { status: 402 });
    }
    if (error instanceof PayPalRequestError && error.issue === "TRANSACTION_REFUSED") {
      return NextResponse.json({
        paymentDeclined: true,
        message: `PayPal refused the capture. Contact PayPal support with debug reference ${error.debugId || "unavailable"}.`,
      }, { status: 402 });
    }
    console.error("[paypal capture and Printful draft]", error);
    return NextResponse.json(
      {
        error: "Payment or Printful fulfillment is still processing. Please contact us if this message remains.",
        ...(process.env.NODE_ENV !== "production" && error instanceof Error
          ? { details: error.message }
          : {}),
      },
      { status: 502 },
    );
  }
}
