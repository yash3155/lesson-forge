import type { Lang } from "../lesson/ir.js";

export const THEME = {
  width: 1920,
  height: 1080,
  fps: 30,
  safeMarginX: 96, // 5% of 1920
  safeMarginY: 54, // 5% of 1080
  captionZoneHeight: 120,
  colors: {
    bg: "#171717",
    surface: "#242424",
    surfaceAlt: "#2E2E2E",
    border: "#484848",
    text: "#F3F6FF",
    textMuted: "#B8B8B8",
    accent: "#E8C45A",
    positive: "#67C8C6",
    warning: "#F87171",
    highlight: "#F0CF69",
  },
  fonts: {
    sansEn: "'Inter', sans-serif",
    sansHi: "'Noto Sans Devanagari', 'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
} as const;

export function fontFamilyForLang(lang: Lang): string {
  return lang === "hi" ? THEME.fonts.sansHi : THEME.fonts.sansEn;
}

export function badgesForLang(lang: Lang): { illustrative: string; external: string } {
  if (lang === "hi") {
    return {
      illustrative: "उदाहरण (काल्पनिक)",
      external: "पुस्तक से बाहर",
    };
  }
  return {
    illustrative: "Illustrative example",
    external: "Beyond the book",
  };
}
