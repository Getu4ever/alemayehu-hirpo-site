"use client";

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
  const cardImage = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={product.image}
      alt={product.title}
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    />
  );
  const imageClass =
    "relative aspect-square overflow-hidden border border-border/50 bg-surface transition-colors group-hover:border-brass/40";

  return (
    <article className="group lift-hover flex flex-col">
      {product.productUrl ? (
        <a
          href={product.productUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${product.title} in the store`}
          className={imageClass}
        >
          {cardImage}
        </a>
      ) : (
        <div className={imageClass}>{cardImage}</div>
      )}

      <div className="mt-4 space-y-2">
        <h3 className="font-display text-lg text-ivory transition-colors group-hover:text-brass">
          {product.productUrl ? (
            <a href={product.productUrl} target="_blank" rel="noopener noreferrer">
              {product.title}
            </a>
          ) : (
            product.title
          )}
        </h3>
        {product.description ? (
          <p className="line-clamp-2 text-sm text-muted">{product.description}</p>
        ) : null}
        <p className="pt-0.5 font-medium tabular-nums text-brass">
          {formatPrintfulPriceRange(product)}
        </p>
        {product.productUrl ? (
          <a
            href={product.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block pt-1 text-sm text-gold underline underline-offset-4 hover:text-gold-soft"
          >
            {locale === "am" ? "በመደብር ይመልከቱ ↗" : "View in store ↗"}
          </a>
        ) : null}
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
  );
}
