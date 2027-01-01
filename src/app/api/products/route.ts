import { NextResponse } from "next/server";
import {
  getPrintfulProducts,
  isPrintfulConfigured,
} from "@/lib/printful";

export async function GET() {
  try {
    if (!isPrintfulConfigured()) {
      return NextResponse.json({
        source: "printful",
        products: [],
        message:
          "Set PRINTFUL_API_KEY to load the Printful catalogue. Public App client credentials require OAuth authorization first.",
      });
    }

    const products = await getPrintfulProducts();
    return NextResponse.json({
      source: "printful",
      products,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load products.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
