/**
 * Paleta oficial da Cássio Festas.
 * Fonte de verdade para usos em TypeScript e referência para as
 * CSS Variables espelhadas em src/app/globals.css.
 */
export const colors = {
  background: "#F8FAFC",
  surface: "#FFFFFF",
  sky: "#00A8E8",
  skyDark: "#0077B6",
  skyDeep: "#00608C",
  skySoft: "#E0F6FF",
  yellow: "#FFD166",
  yellowSoft: "#FFF6DC",
  pink: "#EF476F",
  pinkDark: "#B3123F",
  pinkSoft: "#FFE5EC",
  mint: "#06D6A0",
  mintDark: "#047857",
  mintSoft: "#DFFBF2",
  ink: "#1E293B",
  inkSoft: "#475569",
  muted: "#64748B",
  line: "#E2E8F0",
  whatsapp: "#25D366",
  whatsappDark: "#128C7E",
} as const;

export type ColorName = keyof typeof colors;
export type ColorValue = (typeof colors)[ColorName];
