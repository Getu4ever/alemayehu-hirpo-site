"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryFallbackDescriptions, type GalleryItem } from "@/data/gallery";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ImageLightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const { bilingual, t } = useLanguage();
  const item = items[index];

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onChange((index - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onChange((index + 1) % items.length);
      }
    }
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, items.length, onChange, onClose]);

  if (!item || typeof document === "undefined") return null;

  const title = item.title ? bilingual(item.title).trim() : "";
  const description = item.description ? bilingual(item.description).trim() : "";
  const visibleTitle = title || bilingual(item.alt);
  const visibleDescription = description || bilingual(galleryFallbackDescriptions[item.category]);

  return createPortal((
    <div
      className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${visibleTitle}. ${visibleDescription}`}
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute top-4 right-4 min-h-11 min-w-11 inline-flex items-center justify-center text-ivory hover:text-gold"
        onClick={onClose}
        aria-label={t.close}
      >
        <X size={24} />
      </button>

      <button
        type="button"
        className="absolute left-2 top-1/2 z-10 min-h-11 min-w-11 -translate-y-1/2 inline-flex items-center justify-center text-ivory hover:text-gold md:left-6"
        onClick={(e) => {
          e.stopPropagation();
          onChange((index - 1 + items.length) % items.length);
        }}
        aria-label={t.previous}
      >
        <ChevronLeft size={28} />
      </button>

      <div
        className="relative flex h-[82vh] max-h-[900px] w-full max-w-5xl flex-col overflow-hidden bg-black/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative min-h-0 flex-1">
          <Image
            src={item.src}
            alt={bilingual(item.alt)}
            fill
            sizes="90vw"
            unoptimized
            className="object-contain"
            priority
          />
        </div>
        <div className="shrink-0 border-t border-gold/25 bg-charcoal/95 px-5 py-4 text-center sm:px-8">
          <h2 className="font-display text-lg text-ivory sm:text-xl">{visibleTitle}</h2>
          <p className="mx-auto mt-1 max-w-2xl text-sm leading-relaxed text-ivory/80">
            {visibleDescription}
          </p>
          <p className="mt-2 text-xs text-muted">{index + 1} / {items.length}</p>
        </div>
      </div>

      <button
        type="button"
        className="absolute right-2 top-1/2 z-10 min-h-11 min-w-11 -translate-y-1/2 inline-flex items-center justify-center text-ivory hover:text-gold md:right-6"
        onClick={(e) => {
          e.stopPropagation();
          onChange((index + 1) % items.length);
        }}
        aria-label={t.next}
      >
        <ChevronRight size={28} />
      </button>

    </div>
  ), document.body);
}
