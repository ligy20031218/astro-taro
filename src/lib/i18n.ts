export type SupportedLang = 'en' | 'es' | 'fr' | 'zh' | 'id' | 'ja' | 'ko';

export const SUPPORTED_LANGUAGES: { code: SupportedLang; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'zh', name: '中文' },
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
];

// Minimal placeholder translation util. For now, returns the original text for 'en',
// and a prefixed text for other languages to indicate localization is applied.
// This can be replaced with a real translation provider later.
export function translateText(text: string, lang: SupportedLang): string {
  if (!text) return text;
  if (lang === 'en') return text;
  return `[${lang}] ${text}`;
}

export function translateList(items: string[] = [], lang: SupportedLang): string[] {
  return items.map((t) => translateText(t, lang));
}

