export const typography = {
  display: {
    variable: "--font-fredoka",
    family: "Fredoka",
    fallback: "ui-rounded, system-ui, sans-serif",
  },
  body: {
    variable: "--font-jakarta",
    family: "Plus Jakarta Sans",
    fallback: "ui-sans-serif, system-ui, sans-serif",
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
} as const;

export type Typography = typeof typography;
