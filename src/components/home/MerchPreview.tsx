import Link from "next/link";
import {
  getPrintfulProducts,
  type PrintfulShopProduct,
} from "@/lib/printful";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PrintfulProductCard } from "@/components/shop/PrintfulProductCard";

export async function MerchPreview() {
  let products: PrintfulShopProduct[] = [];
  try {
    products = (await getPrintfulProducts()).slice(0, 4);
  } catch (error) {
    console.error("[printful preview]", error);
  }

  if (!products.length) return null;

  return (
    <section className="section-pad bg-surface/40">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <SectionHeading
            eyebrow="Shop"
            title="Printful Shop"
            titleAm="ሱቅ"
            description="Explore products from the Printful store."
            className="mb-0"
          />
          <Button href="/shop" variant="secondary" className="mb-10 md:mb-14 shrink-0">
            Browse Shop
          </Button>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <PrintfulProductCard key={product.id} product={product} />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted sm:hidden">
          <Link href="/shop" className="text-brass hover:text-gold-soft">
            Browse Shop →
          </Link>
        </p>
      </Container>
    </section>
  );
}
