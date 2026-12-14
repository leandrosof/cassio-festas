import type { Accent, IconName } from "./ui";

export interface Region {
  name: string;
  uf: "DF" | "GO";
  slug: string;
  featured?: boolean;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  themeColor: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  accent: Accent;
}

export interface NavLink {
  label: string;
  href: string;
}
