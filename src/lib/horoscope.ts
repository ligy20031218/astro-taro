import type { ZodiacSign } from "./zodiac";

type Horizon = "daily" | "monthly" | "yearly";

const demoTexts: Record<ZodiacSign, string> = {
  Aries: "Your energy ignites new beginnings—channel it with intention.",
  Taurus: "Steadiness brings results. Nurture routines and your senses.",
  Gemini: "Curiosity opens doors; listen as much as you speak.",
  Cancer: "Gentle boundaries protect your soft power. Tend your home.",
  Leo: "Lead with heart. Express your gifts generously, not loudly.",
  Virgo: "Refinement is sacred. Clear the small to reveal the big.",
  Libra: "Seek harmony without losing your center. Beauty supports truth.",
  Scorpio: "Depth transforms. Release control to gain presence.",
  Sagittarius: "Adventure teaches. Aim far, then walk steadily.",
  Capricorn: "Build with patience. Foundations carry your vision.",
  Aquarius: "Innovate with community. Your ideas want collaborators.",
  Pisces: "Dreams inform reality. Trust symbols and subtle signals."
};

export async function getHoroscope(sign: ZodiacSign, horizon: Horizon): Promise<string> {
  // Placeholder using static copy; swap with real API below when ready.
  const base = demoTexts[sign] ?? "Attune to your inner compass.";
  
  if (horizon === "daily") {
    return `${base} Today, trust your instincts and take one meaningful step forward.`;
  }
  if (horizon === "monthly") {
    return `${base} This month, focus on continuity and small wins. The stars align for steady progress.`;
  }
  return `${base} This year, a chapter closes as another calls you forward. Embrace the transition.`;
}

/*
Example for real-time API (e.g., Aztro via RapidAPI):
export async function getHoroscope(sign: ZodiacSign, horizon: Horizon) {
  const timeframe = horizon === "daily" ? "today" : horizon;
  const res = await fetch(`https://aztro.sameerkumar.website/?sign=${sign.toLowerCase()}&day=${timeframe}`, { 
    method: "POST" 
  });
  if (!res.ok) throw new Error("Horoscope API failed");
  const data = await res.json();
  return data.description as string;
}
*/
