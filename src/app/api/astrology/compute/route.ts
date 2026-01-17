import { NextResponse } from "next/server";
import { computeNatalChart } from "@/lib/astrology";
import type { BirthData } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const birthData: BirthData = await request.json();
    
    // Validate required fields
    if (!birthData.birthDateISO || !birthData.birthPlace) {
      return NextResponse.json(
        { error: "Missing required fields: birthDateISO and birthPlace" },
        { status: 400 }
      );
    }

    const natalChart = computeNatalChart(birthData);
    
    return NextResponse.json({
      success: true,
      natalChart,
      birthData: {
        name: birthData.name,
        birthDateISO: birthData.birthDateISO,
        birthPlace: birthData.birthPlace
      }
    });
  } catch (error) {
    console.error("Error computing natal chart:", error);
    return NextResponse.json(
      { error: "Failed to compute natal chart" },
      { status: 500 }
    );
  }
}
