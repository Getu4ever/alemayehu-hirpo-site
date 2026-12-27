import { NextResponse } from "next/server";
import { getStoredGalleryEdits, saveGalleryEdits } from "@/lib/gallery-store";

export async function GET() {
  const edits = await getStoredGalleryEdits();
  return NextResponse.json({ edits });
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
    await saveGalleryEdits(body.edits);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to save" }, { status: 500 });
  }
}
