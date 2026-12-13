import { NextResponse } from "next/server";
import { getStoredProducts } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = getStoredProducts();
    return NextResponse.json(products);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
