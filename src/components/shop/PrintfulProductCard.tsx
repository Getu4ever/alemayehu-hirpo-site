"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  formatPrintfulPriceRange,
  type PrintfulShopProduct,
} from "@/lib/printful";

export function PrintfulProductCard({
  product,
}: {
  product: PrintfulShopProduct;
}) {
  const { locale } = useLanguage();

  return (
    <Link
      href={`/shop/${product.id}`}
      aria-label={`View ${product.title}`}
      className="group lift-hover flex flex-col"
    >
      <article>
        <div className="relative aspect-square overflow-hidden border border-border/50 bg-surface transition-colors group-hover:border-brass/40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="mt-4 space-y-2">
          <h3 className="font-display text-lg text-ivory transition-colors group-hover:text-brass">
            {product.title}
          </h3>
          {product.description ? (
            <p className="line-clamp-2 text-sm text-muted">{product.description}</p>
          ) : null}
          <p className="pt-0.5 font-medium tabular-nums text-brass">
            {formatPrintfulPriceRange(product)}
          </p>
          <span className="inline-block pt-1 text-sm text-gold underline underline-offset-4 group-hover:text-gold-soft">
            {locale === "am" ? "ዝርዝር ይመልከቱ ↗" : "View details ↗"}
          </span>
          {product.colors.length > 0 || product.sizes.length > 0 ? (
            <div className="flex flex-col gap-2 pt-1">
              {product.colors.length ? (
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                  Colors: {product.colors.slice(0, 8).join(", ")}
                  {product.colors.length > 8 ? ` +${product.colors.length - 8}` : ""}
                </p>
              ) : null}
              {product.sizes.length ? (
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                  Sizes: {product.sizes.join(", ")}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
    </Link>
  );
}
