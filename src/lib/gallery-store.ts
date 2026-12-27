import { put, list } from "@vercel/blob";
import { galleryItems as staticGalleryItems, type GalleryItem } from "@/data/gallery";
import fs from "fs";
import path from "path";

const GALLERY_STORE_PATH = "gallery/custom-gallery.json";
const LOCAL_STORE_FILE = path.join(process.cwd(), ".next", "cache", "custom-gallery.json");

function blobConfigured() {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN?.trim() ||
      process.env.BLOB_STORE_ID?.trim(),
  );
}

export type GalleryEdit = {
  category: GalleryItem["category"];
  titleEn?: string;
  titleAm?: string;
  descEn?: string;
  descAm?: string;
};

export async function getStoredGalleryEdits(): Promise<Record<string, GalleryEdit>> {
  // Try local cache first if blob is suspended or unconfigured
  try {
    if (fs.existsSync(LOCAL_STORE_FILE)) {
      const data = fs.readFileSync(LOCAL_STORE_FILE, "utf8");
      return JSON.parse(data);
    }
  } catch {}

  if (!blobConfigured()) return {};
  try {
    const { blobs } = await list({ prefix: GALLERY_STORE_PATH, limit: 1 });
    const match = blobs.find((b) => b.pathname === GALLERY_STORE_PATH);
    if (!match) return {};
    const res = await fetch(match.url, { cache: "no-store" });
    if (!res.ok) return {};
    return (await res.json()) as Record<string, GalleryEdit>;
  } catch {
    return {};
  }
}

export async function saveGalleryEdits(edits: Record<string, GalleryEdit>) {
  // Always save locally so edits persist immediately
  try {
    const dir = path.dirname(LOCAL_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_STORE_FILE, JSON.stringify(edits, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to write local gallery edits:", err);
  }

  // Attempt blob save if configured, but do not crash if suspended
  if (!blobConfigured()) return;
  try {
    await put(GALLERY_STORE_PATH, JSON.stringify(edits, null, 2), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
  } catch (err: any) {
    console.warn("Vercel Blob save skipped/failed (store may be suspended):", err?.message);
  }
}

export async function getFullGalleryItems(): Promise<GalleryItem[]> {
  const edits = await getStoredGalleryEdits();
  return staticGalleryItems.map((item) => {
    const edit = edits[item.id];
    if (edit) {
      return {
        ...item,
        category: edit.category ?? item.category,
        title: edit.titleEn || edit.titleAm ? { en: edit.titleEn || "", am: edit.titleAm || "" } : item.title,
        description: edit.descEn || edit.descAm ? { en: edit.descEn || "", am: edit.descAm || "" } : item.description,
      };
    }
    return item;
  });
}
