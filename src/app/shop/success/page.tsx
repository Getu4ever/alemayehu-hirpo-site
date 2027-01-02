import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopOrderConfirmation } from "@/components/shop/ShopOrderConfirmation";

export const metadata: Metadata = {
  title: "Order confirmation | Alemayehu Hirpo",
  robots: { index: false, follow: false },
};

export default function ShopSuccessPage({
  searchParams,
}: PageProps<"/shop/success">) {
  return (
    <Suspense fallback={<SuccessLoading />}>
      <ShopSuccessContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ShopSuccessContent({
  searchParams,
}: Pick<PageProps<"/shop/success">, "searchParams">) {
  const { session_id: sessionId, paypal_order_id: paypalOrderId } = await searchParams;
  return (
    <ShopOrderConfirmation
      sessionId={Array.isArray(sessionId) ? sessionId[0] ?? "" : sessionId ?? ""}
      paypalOrderId={Array.isArray(paypalOrderId) ? paypalOrderId[0] ?? "" : paypalOrderId ?? ""}
    />
  );
}

function SuccessLoading() {
  return (
    <section className="section-pad pt-32 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-gold">Alemayehu Hirpo Shop</p>
      <h1 className="mt-4 font-display text-4xl text-ivory">Finishing your order</h1>
      <p className="mt-5 text-muted">We’re confirming your payment and order details.</p>
    </section>
  );
}
