import type { Accent, IconName } from "./ui";

export type CategoryId = "inflaveis" | "classicos" | "lanches" | "estrutura";
export type CategoryFilterId = "todos" | CategoryId;

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  icon: IconName;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategoryId;
  description: string;
  image?: string;
  alt?: string;
  highlights: string[];
  badge?: string;
  featured?: boolean;
}

export interface Combo {
  id: string;
  name: string;
  tagline: string;
  description: string;
  items: string[];
  image?: string;
  alt?: string;
  accent: Accent;
}
