import { NextResponse } from "next/server";
import { getSearchIndex } from "@/lib/help/registry";

/** Client-safe help search index (no article bodies). Fetched once per page session. */
export async function GET() {
  try {
    return NextResponse.json(getSearchIndex());
  } catch (error) {
    console.error("help index route failed", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
