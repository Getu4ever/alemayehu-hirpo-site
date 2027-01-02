import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PrintfulProductDetail } from "@/components/shop/PrintfulProductDetail";
import {
  getPrintfulProduct,
} from "@/lib/printful";
import { isPayPalConfigured } from "@/lib/paypal-checkout";

export const instant = false;

export default async function ShopProductPage({
  params,
}: PageProps<"/shop/[id]">) {
  return (
    <Suspense fallback={<ProductLoading />}>
      <ShopProductContent params={params} />
    </Suspense>
  );
}

async function ShopProductContent({
  params,
}: Pick<PageProps<"/shop/[id]">, "params">) {
  const { id } = await params;
  let product = null;

  try {
    product = await getPrintfulProduct(id, false);
  } catch (error) {
    console.error("[printful product detail]", error);
  }

  if (!product) notFound();

  return (
    <section className="section-pad pt-28 sm:pt-36">
      <Container>
        <Link
          href="/shop"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-gold"
        >
          <span aria-hidden="true">←</span> Back to shop
        </Link>
        <PrintfulProductDetail
          product={product}
          checkoutEnabled={isPayPalConfigured()}
        />
      </Container>
    </section>
  );
}

function ProductLoading() {
  return (
    <section className="section-pad pt-28 sm:pt-36">
      <Container>
        <div className="grid animate-pulse gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-square bg-surface" />
          <div className="space-y-5 pt-4">
            <div className="h-4 w-32 bg-surface" />
            <div className="h-10 w-3/4 bg-surface" />
            <div className="h-5 w-1/3 bg-surface" />
          </div>
        </div>
      </Container>
    </section>
  );
}
