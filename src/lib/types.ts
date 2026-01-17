// Comprehensive Astrology & Tarot Data Models

export type BirthData = {
  name?: string;
  gender?: string;
  birthDateISO: string;             // 1999-07-12
  birthTimeLocal?: string;          // 14:23
  birthTZ?: string;                 // e.g. Asia/Shanghai
  birthPlace: { 
    city: string; 
    lat: number; 
    lon: number; 
  };
  currentPlace?: { 
    lat: number; 
    lon: number; 
  };
};

export type ChartPoint = {
  key: 'Sun'|'Moon'|'Mercury'|'Venus'|'Mars'|'Jupiter'|'Saturn'|'Uranus'|'Neptune'|'Pluto'|'Asc'|'MC';
  sign: string; 
  degree: number; 
  house: number;
  speed?: number; 
  retrograde?: boolean;
};

export type Aspect = { 
  a: string; 
  b: string; 
  type: 'conj'|'opp'|'trine'|'square'|'sextile'; 
  orb: number; 
  exact: boolean; 
};

export type NatalChart = { 
  points: ChartPoint[]; 
  aspects: Aspect[]; 
  houses: { 
    house: number; 
    cusp: number; 
    sign: string; 
  }[]; 
};

export type HoroscopeUnit = {
  scope: 'daily'|'weekly'|'monthly'|'yearly';
  signBase: 'sun'|'rising';
  startISO: string; 
  endISO: string;
  scores: { 
    love: number; 
    career: number; 
    wealth: number; 
    health: number; 
  };
  keyDates: string[]; 
  tipsDo: string[]; 
  tipsDont: string[]; 
  lucky: { 
    color?: string; 
    number?: number; 
  };
  text?: string; // AI generated (optional for new format)
  summary?: string; // Overall summary of the horoscope reading
  suggestions?: string[]; // Practical suggestions for the time period
  sections?: { // New comprehensive sections
    id: string;
    title: string;
    content: string;
  }[];
};

export type TarotCard = { 
  id: number; 
  name: string; 
  arcana: 'major'|'minor'; 
  suit?: 'wands'|'cups'|'swords'|'pentacles'; 
  upright: boolean; 
};

export type TarotSpread = { 
  name: '3-card'|'celtic'|'relationship'|'zodiac'; 
  positions: string[]; 
};

export type TarotSession = { 
  seed: string; 
  spread: TarotSpread; 
  cards: (TarotCard & { positionIndex: number; })[]; 
  question: string; 
  readingText: string; 
};

export type PersonaPrefs = {
  tone: 'practical'|'mystical'|'psychological';
  focus: 'love'|'career'|'health'|'general';
  detail: 'brief'|'detailed'|'comprehensive';
};
