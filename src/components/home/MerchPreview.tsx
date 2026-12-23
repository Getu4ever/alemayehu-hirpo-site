import Link from "next/link";
import { getShopProducts } from "@/lib/printify";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MerchCard } from "@/components/shop/MerchCard";

export async function MerchPreview() {
  const products = (await getShopProducts())
    .filter((product) => product.source === "printify")
    .slice(0, 4);

  if (!products.length) return null;

  return (
    <section className="section-pad bg-surface/40">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <SectionHeading
            eyebrow="Shop"
            title="Live Catalogue"
            titleAm="ቀጥታ ካታሎግ"
            description="Browse the catalogue, order online, and have your items delivered straight to you."
            className="mb-0"
          />
          <Button href="/shop" variant="secondary" className="mb-10 md:mb-14 shrink-0">
            Browse Shop
          </Button>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <MerchCard key={product.id} product={product} />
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
