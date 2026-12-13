import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getStoreContent, saveStoreContent } from "@/lib/storage";

export async function GET() {
  try {
    const content = getStoreContent();
    return NextResponse.json(content);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch content" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const current = getStoreContent();
    const updated = { ...current, ...body };
    saveStoreContent(updated);
    return NextResponse.json({ success: true, content: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 });
  }
}
