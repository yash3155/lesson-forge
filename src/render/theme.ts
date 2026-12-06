import type { Lang } from "../lesson/ir.js";

export const THEME = {
  width: 1920,
  height: 1080,
  fps: 30,
  safeMarginX: 96, // 5% of 1920
  safeMarginY: 54, // 5% of 1080
  captionZoneHeight: 120,
  colors: {
    bg: "#171815",
    bgHaze: "#20211D",
    bgVignette: "#11120F",
    surface: "#20211E",
    surfaceAlt: "#262722",
    border: "#363730",
    borderSubtle: "rgba(255, 255, 255, 0.10)",
    text: "#F2EFE9",
    textMuted: "#A8A59B",
    accent: "#E2C15A", // warm gold (active focus)
    positive: "#5EC9A7", // mint/teal (result / confirmed explanation)
    info: "#7AA8D8", // muted blue (inputs / data)
    warning: "#E07A68", // coral (warnings / myth)
    highlight: "#E2C15A", // warm gold highlight
    violet: "#A89AD8", // lavender (alternatives)
    railInactive: "#3A3B35",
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
