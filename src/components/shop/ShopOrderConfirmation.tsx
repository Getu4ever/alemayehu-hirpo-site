"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";

export function ShopOrderConfirmation({ sessionId, paypalOrderId = "" }: { sessionId: string; paypalOrderId?: string }) {
  const [status, setStatus] = useState<"processing" | "complete" | "error">(
    paypalOrderId ? "complete" : sessionId ? "processing" : "error",
  );
  const [orderId, setOrderId] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    async function createOrder() {
      for (let attempt = 0; attempt < 4; attempt += 1) {
        try {
          const response = await fetch("/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sessionId }),
          });
          const data = await response.json();
          if (response.ok) {
            if (active) {
              setOrderId(data.orderId);
              setStatus("complete");
            }
            return;
          }
        } catch {
          // A verified webhook may still finish the same idempotent order.
        }
        if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 1500 * (attempt + 1)));
      }
      if (active) setStatus("error");
    }

    if (sessionId && !paypalOrderId) void createOrder();
    return () => { active = false; };
  }, [paypalOrderId, sessionId]);

  return (
    <section className="section-pad pt-32">
      <Container narrow className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Alemayehu Hirpo Shop</p>
        <h1 className="mt-4 font-display text-4xl text-ivory">{status === "complete" ? "Thank you for your order" : "Finishing your order"}</h1>
        {status === "processing" ? (
          <p className="mt-5 text-muted">Your payment is confirmed. We’re sending the order to Printful for fulfillment.</p>
        ) : null}
        {status === "complete" ? (
          <p className="mt-5 text-muted">Your order has been sent to Printful. Order reference: {orderId ?? (paypalOrderId || "confirmed")}.</p>
        ) : null}
        {status === "error" ? (
          <p role="alert" className="mt-5 text-muted">Your payment may have succeeded, but fulfillment confirmation is taking longer than expected. Please contact us with your payment receipt.</p>
        ) : null}
        <Link href="/shop" className="mt-8 inline-flex min-h-11 items-center border border-gold px-6 py-3 text-sm uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-charcoal">
          Return to shop
        </Link>
      </Container>
    </section>
  );
}
