import type { SiteConfig } from "@/types";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "");

export const site: SiteConfig = {
  name: "Cássio Festas",
  shortName: "Cássio Festas",
  tagline: "Faça seu filho pular de alegria!",
  description:
    "Aluguel de brinquedos para festas infantis no DF e Entorno: infláveis, cama elástica, tobogã, piscina de bolinhas, mesas e estrutura. Monte seu orçamento pelo WhatsApp.",
  url: siteUrl,
  locale: "pt_BR",
  themeColor: "#00A8E8",
};

export const palavrasChave = [
  "aluguel de brinquedos festa infantil DF",
  "locação de brinquedos Planaltina DF",
  "aluguel de cama elástica DF e Entorno",
  "futebol de sabão Planaltina",
  "tobogã inflável DF",
  "piscina de bolinhas para festa",
  "mesas e cadeiras para festa DF",
  "brinquedos para festa Planaltina GO",
  "Cássio Festas",
  "locação de brinquedos Sobradinho",
  "brinquedos para festa Formosa GO",
  "estrutura para festas Taguatinga",
];
