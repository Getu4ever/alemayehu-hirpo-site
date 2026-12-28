import { put, list } from "@vercel/blob";
import { galleryItems as staticGalleryItems, type GalleryItem } from "@/data/gallery";
import fs from "fs";
import path from "path";

const GALLERY_STORE_PATH = "gallery/custom-gallery.json";
// Keep local edits outside Next's disposable build/cache directory.
const LOCAL_STORE_FILE = path.join(process.cwd(), "data", "gallery-edits.json");
const VALID_CATEGORIES = new Set(staticGalleryItems.map((item) => item.category));
for (const item of ["portrait", "concert", "studio", "promo", "club-nights", "behind-the-scenes", "archival", "fans", "with-fans", "with-artists"] as const) {
  VALID_CATEGORIES.add(item);
}

function blobConfigured() {
  const hasBlobCredentials = Boolean(
    process.env.BLOB_READ_WRITE_TOKEN?.trim() || process.env.BLOB_STORE_ID?.trim(),
  );

  // Keep plain local development independent from a remote store. Vercel
  // deployments set VERCEL=1; local Blob access can be opted into explicitly.
  return (
    hasBlobCredentials &&
    (process.env.VERCEL === "1" || process.env.GALLERY_STORE_MODE === "remote")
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
  if (blobConfigured()) {
    const { blobs } = await list({ prefix: GALLERY_STORE_PATH, limit: 1 });
    const match = blobs.find((b) => b.pathname === GALLERY_STORE_PATH);
    if (!match) return {};
    const res = await fetch(match.url, { cache: "no-store" });
    if (!res.ok) throw new Error("Could not read gallery changes from Vercel Blob.");
    return (await res.json()) as Record<string, GalleryEdit>;
  }

  try {
    if (!fs.existsSync(LOCAL_STORE_FILE)) return {};
    return JSON.parse(fs.readFileSync(LOCAL_STORE_FILE, "utf8")) as Record<string, GalleryEdit>;
  } catch (error) {
    console.error("Failed to read local gallery edits:", error);
    return {};
  }
}

export async function saveGalleryEdits(
  edits: Record<string, GalleryEdit>,
  additionalItems: GalleryItem[] = [],
) {
  const safeEdits: Record<string, GalleryEdit> = {};
  for (const item of [...staticGalleryItems, ...additionalItems]) {
    const edit = edits[item.id];
    if (!edit || !VALID_CATEGORIES.has(edit.category)) continue;
    safeEdits[item.id] = {
      category: edit.category,
      ...(typeof edit.titleEn === "string" ? { titleEn: edit.titleEn } : {}),
      ...(typeof edit.titleAm === "string" ? { titleAm: edit.titleAm } : {}),
      ...(typeof edit.descEn === "string" ? { descEn: edit.descEn } : {}),
      ...(typeof edit.descAm === "string" ? { descAm: edit.descAm } : {}),
    };
  }

  // Blob is authoritative on Vercel and when local remote mode is enabled.
  // Do not report success when a configured remote write fails.
  if (blobConfigured()) {
    await put(GALLERY_STORE_PATH, JSON.stringify(safeEdits, null, 2), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
    });

    // A successful upload response is not enough: confirm the canonical blob
    // can be listed and read before telling the admin the changes are saved.
    const persistedEdits = await getStoredGalleryEdits();
    if (JSON.stringify(persistedEdits) !== JSON.stringify(safeEdits)) {
      throw new Error("Gallery changes were uploaded but could not be verified. Please try saving again.");
    }
  }

  // Mirror edits locally for persistence while developing without Blob.
  try {
    const dir = path.dirname(LOCAL_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_STORE_FILE, JSON.stringify(safeEdits, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to write local gallery edits:", err);
    if (!blobConfigured()) throw new Error("Could not save gallery changes locally.");
  }

  return safeEdits;
}

export async function getFullGalleryItems(
  additionalItems: GalleryItem[] = [],
): Promise<GalleryItem[]> {
  let edits: Record<string, GalleryEdit> = {};
  try {
    edits = await getStoredGalleryEdits();
  } catch (error) {
    // Keep the public gallery available if the remote store is temporarily
    // unavailable. Admin reads and writes remain strict so they surface errors.
    console.error("Could not load gallery edits; using the bundled gallery data:", error);
  }

  return [...additionalItems, ...staticGalleryItems].map((item) => {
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
