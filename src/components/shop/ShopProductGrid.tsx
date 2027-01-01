import { Suspense } from "react";
import {
  getPrintfulProducts,
  type PrintfulShopProduct,
} from "@/lib/printful";
import { PrintfulProductCard } from "@/components/shop/PrintfulProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ShopGridSkeleton() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-square bg-surface border border-border/40" />
          <div className="mt-4 h-5 w-2/3 bg-surface" />
          <div className="mt-2 h-4 w-full bg-surface/70" />
          <div className="mt-3 h-4 w-20 bg-surface" />
        </div>
      ))}
    </div>
  );
}

async function ShopProducts() {
  let products: PrintfulShopProduct[] = [];
  try {
    products = await getPrintfulProducts();
  } catch (error) {
    console.error("[printful shop]", error);
    products = [];
  }

  if (!products.length) {
    return (
      <EmptyState message="The Printful shop catalogue is not available right now. Please check back soon." />
    );
  }

  return (
    <div className="space-y-16">
      <div>
        <SectionHeading
          eyebrow="Printful"
          title="Shop Products"
          titleAm="የሱቅ ምርቶች"
          description="Browse products from the Printful store."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <PrintfulProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {!products.some((product) => product.productUrl) ? (
        <p className="mx-auto max-w-lg text-center text-sm text-muted">
          Product links appear here when a public storefront URL is configured.
        </p>
      ) : null}
    </div>
  );
}

export function ShopProductGrid() {
  return (
    <Suspense fallback={<ShopGridSkeleton />}>
      <ShopProducts />
    </Suspense>
  );
}
