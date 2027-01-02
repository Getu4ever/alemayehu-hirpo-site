"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  PayPalButtons,
  PayPalScriptProvider,
  usePayPalScriptReducer,
} from "@paypal/react-paypal-js/sdk-v5";

function PayPalScriptStatus() {
  const [{ isRejected }] = usePayPalScriptReducer();
  if (!isRejected) return null;

  return (
    <p role="alert" className="mt-3 text-sm text-red-300">
      PayPal did not load. Check that the Client ID and server Secret belong to the same PayPal app, restart the server after changing credentials, and allow www.paypal.com in your browser or network.
    </p>
  );
}

export function PayPalCheckout({ productId, syncVariantId }: { productId: string; syncVariantId: number }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pendingOrderId, setPendingOrderId] = useState("");
  const [processingOrder, setProcessingOrder] = useState(false);
  const [paymentPending, setPaymentPending] = useState(false);
  const [checkoutBlocked, setCheckoutBlocked] = useState(false);
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID?.trim();

  async function finishApprovedOrder(orderId: string): Promise<"restart" | "done" | undefined> {
    setPendingOrderId(orderId);
    setProcessingOrder(true);
    setPaymentPending(false);
    setCheckoutBlocked(false);
    setMessage("");
    try {
      const response = await fetch("/api/orders/paypal-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const result = await response.json();
      if (result.pending) {
        setPaymentPending(true);
        setMessage("PayPal is still processing this payment. Don’t pay again; check the status again in a few moments.");
        return;
      }
      if (result.paymentDeclined) {
        setPendingOrderId("");
        setCheckoutBlocked(!result.restartCheckout);
        setMessage(result.message || "PayPal declined this payment.");
        return result.restartCheckout ? "restart" : undefined;
      }
      if (!response.ok) {
        setMessage(
          result.details ||
            `Order ${orderId} is not confirmed yet. Use retry to finish this order; do not make a second payment.`,
        );
        return;
      }
      setPendingOrderId("");
      router.push(`/shop/success?paypal_order_id=${encodeURIComponent(result.orderId)}`);
      return "done";
    } catch {
      setMessage(`Order ${orderId} could not be confirmed yet. Use retry to finish this order; do not make a second payment.`);
    } finally {
      setProcessingOrder(false);
    }
  }

  if (!clientId) return <p className="mt-4 text-sm text-muted">PayPal checkout is being configured.</p>;

  return (
    <div className="mt-7 border border-border/60 bg-surface/70 p-5 sm:p-6">
      <p className="mb-4 text-sm text-muted">Pay securely with PayPal. PayPal will collect your shipping address.</p>
      <PayPalScriptProvider options={{ clientId, currency: "EUR", intent: "capture" }}>
        <PayPalScriptStatus />
        <PayPalButtons
          disabled={Boolean(pendingOrderId) || checkoutBlocked}
          style={{ layout: "vertical", color: "gold", shape: "rect", label: "paypal" }}
          createOrder={async () => {
            setMessage("");
            const response = await fetch("/api/orders/paypal-create", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ productId, syncVariantId }),
            });
            const data = await response.json();
            if (!response.ok || !data.orderId) throw new Error(data.error || "Could not start PayPal checkout.");
            return data.orderId as string;
          }}
          onApprove={async (data, actions) => {
            const result = await finishApprovedOrder(data.orderID);
            if (result === "restart") return actions.restart();
          }}
          onCancel={() => setMessage("Checkout was cancelled. Your payment was not captured.")}
          onError={(error) => {
            console.error("[paypal checkout]", error);
            setMessage("PayPal could not complete checkout. Please try again.");
          }}
        />
      </PayPalScriptProvider>
      {message ? <p role="alert" className={`mt-3 text-sm ${paymentPending ? "text-gold" : "text-red-300"}`}>{message}</p> : null}
      {pendingOrderId && !checkoutBlocked ? (
        <button
          type="button"
          disabled={processingOrder}
          onClick={() => finishApprovedOrder(pendingOrderId)}
          className="mt-4 min-h-11 w-full border border-gold px-5 py-3 text-sm font-semibold uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-charcoal disabled:opacity-50"
        >
          {processingOrder
            ? "Checking PayPal payment status…"
            : paymentPending
              ? "Check PayPal payment status"
              : "Retry order confirmation"}
        </button>
      ) : null}
    </div>
  );
}
