import { NextResponse } from "next/server";
import { getHoroscope } from "@/lib/horoscope";
import type { ZodiacSign } from "@/lib/zodiac";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sign = searchParams.get("sign") as string | null;
  const horizon = (searchParams.get("horizon") as "daily" | "monthly" | "yearly") ?? "daily";
  
  if (!sign) {
    return NextResponse.json({ error: "Missing sign parameter" }, { status: 400 });
  }
  
  try {
    const text = await getHoroscope(sign as ZodiacSign, horizon);
    return NextResponse.json({ sign, horizon, text });
  } catch {
    return NextResponse.json({ error: "Failed to fetch horoscope" }, { status: 500 });
  }
}
