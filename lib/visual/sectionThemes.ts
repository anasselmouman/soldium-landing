/** Per-section visual identity — accents, glows, watermark placement */
export type SectionTone =
  | "default"
  | "product"
  | "story"
  | "ecosystem"
  | "difference"
  | "stats"
  | "journey"
  | "trust"
  | "launch";

export const sectionThemes: Record<
  SectionTone,
  {
    glow: "section" | "cta";
    gridOpacity: number;
    watermarkOpacity: number;
    accent: string;
    accentMuted: string;
  }
> = {
  default: {
    glow: "section",
    gridOpacity: 0.22,
    watermarkOpacity: 0.04,
    accent: "rgba(34,211,238,0.35)",
    accentMuted: "rgba(34,211,238,0.12)",
  },
  product: {
    glow: "section",
    gridOpacity: 0.18,
    watermarkOpacity: 0.06,
    accent: "rgba(34,211,238,0.4)",
    accentMuted: "rgba(232,121,249,0.1)",
  },
  story: {
    glow: "section",
    gridOpacity: 0.2,
    watermarkOpacity: 0.05,
    accent: "rgba(251,191,36,0.25)",
    accentMuted: "rgba(34,211,238,0.1)",
  },
  ecosystem: {
    glow: "section",
    gridOpacity: 0.24,
    watermarkOpacity: 0.055,
    accent: "rgba(59,130,246,0.3)",
    accentMuted: "rgba(34,211,238,0.14)",
  },
  difference: {
    glow: "section",
    gridOpacity: 0.2,
    watermarkOpacity: 0.05,
    accent: "rgba(232,121,249,0.28)",
    accentMuted: "rgba(251,191,36,0.08)",
  },
  stats: {
    glow: "section",
    gridOpacity: 0.26,
    watermarkOpacity: 0.07,
    accent: "rgba(34,211,238,0.45)",
    accentMuted: "rgba(232,121,249,0.12)",
  },
  journey: {
    glow: "section",
    gridOpacity: 0.22,
    watermarkOpacity: 0.05,
    accent: "rgba(34,211,238,0.38)",
    accentMuted: "rgba(59,130,246,0.1)",
  },
  trust: {
    glow: "section",
    gridOpacity: 0.2,
    watermarkOpacity: 0.045,
    accent: "rgba(34,211,238,0.32)",
    accentMuted: "rgba(232,121,249,0.1)",
  },
  launch: {
    glow: "cta",
    gridOpacity: 0.25,
    watermarkOpacity: 0.08,
    accent: "rgba(232,121,249,0.35)",
    accentMuted: "rgba(34,211,238,0.15)",
  },
};
