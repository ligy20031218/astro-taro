import { NextResponse } from "next/server";
import { TAROT_SPREADS } from "@/lib/advanced-tarot";

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      spreads: TAROT_SPREADS
    });
  } catch (error) {
    console.error("Error fetching tarot spreads:", error);
    return NextResponse.json(
      { error: "Failed to fetch tarot spreads" },
      { status: 500 }
    );
  }
}
