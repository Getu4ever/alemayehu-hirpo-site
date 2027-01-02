"use client";

import { useMemo, useState } from "react";
import { PayPalCheckout } from "@/components/shop/PayPalCheckout";
import { type PrintfulShopProduct } from "@/lib/printful";

function money(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function PrintfulProductDetail({
  product,
  checkoutEnabled,
}: {
  product: PrintfulShopProduct;
  checkoutEnabled: boolean;
}) {
  const variants = product.variants;
  const [selectedSize, setSelectedSize] = useState(variants[0]?.size ?? "");
  const [selectedColor, setSelectedColor] = useState(variants[0]?.color ?? "");
  const [selectedVariantId, setSelectedVariantId] = useState(variants[0]?.id ?? 0);
  const [activeImage, setActiveImage] = useState(product.image);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const sizes = [...new Set(variants.map((variant) => variant.size).filter(Boolean))] as string[];
  const colors = [...new Set(variants.map((variant) => variant.color).filter(Boolean))] as string[];
  const selectedVariant = useMemo(() => {
    if (sizes.length || colors.length) {
      return (
        variants.find(
          (variant) =>
            (!sizes.length || variant.size === selectedSize) &&
            (!colors.length || variant.color === selectedColor),
        ) ?? variants[0]
      );
    }
    return variants.find((variant) => variant.id === selectedVariantId) ?? variants[0];
  }, [colors.length, selectedColor, selectedSize, selectedVariantId, sizes.length, variants]);

  const images = useMemo(() => {
    if (!selectedVariant) return [product.image];
    return [...new Set([product.image, selectedVariant.image, ...selectedVariant.mockups])].filter(Boolean);
  }, [product.image, selectedVariant]);

  if (!selectedVariant) {
    return <p className="text-muted">This product has no available variants right now.</p>;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)] lg:gap-16">
      <div>
        <div className="overflow-hidden border border-border/60 bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeImage}
            alt={`${product.title}${selectedVariant.size ? `, ${selectedVariant.size}` : ""}`}
            className="aspect-square w-full object-cover"
          />
        </div>
        {images.length > 1 ? (
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveImage(image)}
                aria-label={`Show product image ${index + 1}`}
                aria-pressed={activeImage === image}
                className={`w-20 shrink-0 overflow-hidden border transition-colors ${activeImage === image ? "border-gold" : "border-border/50 hover:border-brass"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="" className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="lg:py-4">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Printful collection</p>
        <h1 className="mt-3 font-display text-4xl text-ivory sm:text-5xl">{product.title}</h1>
        {product.description ? (
          <p className="mt-5 whitespace-pre-line text-muted">{product.description}</p>
        ) : null}
        <p className="mt-6 font-display text-2xl tabular-nums text-gold">
          {money(selectedVariant.priceCents)}
        </p>

        {sizes.length ? (
          <fieldset className="mt-8">
            <legend className="mb-3 text-xs uppercase tracking-[0.17em] text-muted">Size</legend>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setSelectedSize(size);
                    const match = variants.find((variant) => variant.size === size && (!colors.length || variant.color === selectedColor));
                    if (match) setActiveImage(match.image);
                  }}
                  aria-pressed={selectedSize === size}
                  className={`min-w-12 border px-3 py-2 text-sm transition-colors ${selectedSize === size ? "border-gold bg-gold text-charcoal" : "border-border text-ivory hover:border-gold"}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        {colors.length ? (
          <fieldset className="mt-6">
            <legend className="mb-3 text-xs uppercase tracking-[0.17em] text-muted">Color</legend>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => {
                    setSelectedColor(color);
                    const match = variants.find((variant) => variant.color === color && (!sizes.length || variant.size === selectedSize));
                    if (match) setActiveImage(match.image);
                  }}
                  aria-pressed={selectedColor === color}
                  className={`border px-4 py-2 text-sm transition-colors ${selectedColor === color ? "border-gold bg-gold text-charcoal" : "border-border text-ivory hover:border-gold"}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        {!sizes.length && !colors.length && variants.length > 1 ? (
          <label className="mt-6 block text-xs uppercase tracking-[0.17em] text-muted">
            Variant
            <select
              value={selectedVariant.id}
              onChange={(event) => {
                const next = variants.find((variant) => variant.id === Number(event.target.value));
                setSelectedVariantId(Number(event.target.value));
                if (next) setActiveImage(next.image);
              }}
              className="mt-2 block w-full border border-border bg-charcoal px-4 py-3 text-sm text-ivory"
            >
              {variants.map((variant) => (
                <option key={variant.id} value={variant.id}>{variant.name}</option>
              ))}
            </select>
          </label>
        ) : null}

        <button
          type="button"
          onClick={() => setCheckoutOpen((open) => !open)}
          disabled={!checkoutEnabled}
          className="mt-8 inline-flex min-h-12 w-full items-center justify-center bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-charcoal transition-colors hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {checkoutEnabled ? "Buy now" : "Online checkout is being configured"}
        </button>
        {!checkoutEnabled ? (
          <p className="mt-3 text-sm text-muted">
            This item is available to view. Secure checkout will appear after payment setup is complete.
          </p>
        ) : null}

      {checkoutOpen && checkoutEnabled ? (
        <PayPalCheckout
          key={selectedVariant.id}
          productId={product.id}
          syncVariantId={selectedVariant.id}
        />
      ) : null}
      </div>
    </div>
  );
}
