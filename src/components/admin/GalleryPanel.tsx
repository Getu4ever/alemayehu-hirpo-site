"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { galleryItems, galleryCategories, type GalleryItem } from "@/data/gallery";

export function GalleryPanel({ secret }: { secret: string }) {
  const [items, setItems] = useState<GalleryItem[]>(galleryItems);
  const [edits, setEdits] = useState<Record<string, { category: GalleryItem["category"]; titleEn?: string; titleAm?: string; descEn?: string; descAm?: string }>>({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/gallery/manage")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Could not load saved gallery changes.");
        return data;
      })
      .then((data) => {
        if (data.edits) setEdits(data.edits);
        if (Array.isArray(data.items)) setItems(data.items);
      })
      .catch((err: unknown) =>
        setMessage(err instanceof Error ? err.message : "Could not load saved gallery changes."),
      )
      .finally(() => setLoading(false));
  }, []);
  const handleUpdate = (id: string, category: GalleryItem["category"], field: string, value: string) => {
    setEdits((prev) => {
      const existing = prev[id] || { category };
      return {
        ...prev,
        [id]: {
          ...existing,
          [field]: value,
        },
      };
    });
  };


  const handleSaveAll = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/gallery/manage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": secret,
        },
        body: JSON.stringify({ edits }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save");
      setEdits(data.edits);
      setMessage("Gallery changes saved and verified successfully.");
    } catch (err: unknown) {
      setMessage(err instanceof Error ? err.message : "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="border border-border bg-surface/30 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-xl text-brass">Manage Gallery</h2>
          <p className="text-sm text-muted mt-1">
            Categorize, title, and describe all gallery photos. Changes apply instantly to the live gallery.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSaveAll}
          disabled={saving || loading}
          className="bg-gold text-charcoal px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-gold-soft transition-colors disabled:opacity-50"
        >
          {loading ? "Loading saved changes..." : saving ? "Saving..." : "Save All Gallery Changes"}
        </button>
      </div>

      {message && (
        <p className="mb-6 text-sm text-ethio-yellow font-medium">{message}</p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const current = edits[item.id] || {};
          const category = current.category || item.category;
          return (
            <div key={item.id} className="border border-border bg-charcoal p-4 flex flex-col gap-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
                <Image
                  src={item.src}
                  alt="Gallery preview"
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="text-xs text-muted">ID: {item.id}</div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-ivory/80 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => handleUpdate(item.id, item.category, "category", e.target.value)}
                  className="w-full bg-surface border border-border px-3 py-2 text-xs text-ivory focus:outline-gold"
                >
                  {galleryCategories
                    .filter((c) => c.id !== "all")
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label.en}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-ivory/80 mb-1">
                  Title (English)
                </label>
                <input
                  type="text"
                  placeholder="Photo title"
                  value={current.titleEn ?? item.title?.en ?? ""}
                  onChange={(e) => handleUpdate(item.id, item.category, "titleEn", e.target.value)}
                  className="w-full bg-surface border border-border px-3 py-2 text-xs text-ivory focus:outline-gold"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-ivory/80 mb-1">
                  Description (English)
                </label>
                <textarea
                  rows={2}
                  placeholder="Short description"
                  value={current.descEn ?? item.description?.en ?? ""}
                  onChange={(e) => handleUpdate(item.id, item.category, "descEn", e.target.value)}
                  className="w-full bg-surface border border-border px-3 py-2 text-xs text-ivory focus:outline-gold resize-none"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
