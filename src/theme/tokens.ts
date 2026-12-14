import { colors } from "./colors";
import { typography } from "./typography";

export const tokens = {
  colors,
  typography,
  radii: {
    card: "1.5rem",
    panel: "2rem",
    pill: "999px",
  },
  shadows: {
    soft: "0 18px 50px -24px rgba(30, 41, 59, 0.28)",
    lift: "0 26px 60px -24px rgba(30, 41, 59, 0.35)",
    glow: "0 18px 40px -18px rgba(0, 168, 232, 0.45)",
  },
  layout: {
    container: "80rem",
    headerHeight: "4.5rem",
    sectionGap: "5rem",
  },
  gradients: {
    hero: `linear-gradient(135deg, ${colors.skySoft} 0%, ${colors.surface} 45%, ${colors.yellowSoft} 100%)`,
    cta: `linear-gradient(120deg, ${colors.pink} 0%, ${colors.sky} 100%)`,
    mint: `linear-gradient(135deg, ${colors.mintSoft} 0%, ${colors.surface} 100%)`,
  },
} as const;

export type Tokens = typeof tokens;
