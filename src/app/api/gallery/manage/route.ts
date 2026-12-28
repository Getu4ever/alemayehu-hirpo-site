import { NextResponse } from "next/server";
import {
  getStoredGalleryEdits,
  getFullGalleryItems,
  saveGalleryEdits,
  type GalleryEdit,
} from "@/lib/gallery-store";
import {
  readApprovedFanGallery,
  readApprovedFanGalleryForAdmin,
} from "@/lib/fan-gallery";

export async function GET() {
  try {
    const edits = await getStoredGalleryEdits();
    const approvedFanItems = await readApprovedFanGallery();
    const items = await getFullGalleryItems(approvedFanItems);
    return NextResponse.json({ edits, items });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not load gallery changes.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const headerSecret = req.headers.get("x-admin-secret");
    const secret = headerSecret || body.secret;
    const adminSecret = process.env.ADMIN_SECRET?.trim();
    if (!adminSecret || secret !== adminSecret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!body.edits || typeof body.edits !== "object" || Array.isArray(body.edits)) {
      return NextResponse.json({ error: "Gallery edits must be an object." }, { status: 400 });
    }
    const storedEdits = await getStoredGalleryEdits();
    const approvedFanItems = await readApprovedFanGalleryForAdmin();
    const edits = await saveGalleryEdits(
      { ...storedEdits, ...(body.edits as Record<string, GalleryEdit>) },
      approvedFanItems,
    );
    return NextResponse.json({ success: true, edits });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to save";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
