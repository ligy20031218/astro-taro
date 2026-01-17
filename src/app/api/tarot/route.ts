import { NextResponse } from "next/server";
import { drawTarot } from "@/lib/tarot";

export async function GET() {
  try {
    const reading = drawTarot({ spread: "three" });
    return NextResponse.json(reading);
  } catch {
    return NextResponse.json({ error: "Failed to draw tarot cards" }, { status: 500 });
  }
}
