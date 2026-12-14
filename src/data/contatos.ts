import type { SiteContact } from "@/types";

export const WHATSAPP_PRIMARY = "5561996097400";

export const contato: SiteContact = {
  whatsappPrimary: WHATSAPP_PRIMARY,
  email: "cassiofestaseventos@gmail.com",
  phones: [
    {
      id: "whatsapp-principal",
      label: "WhatsApp principal",
      display: "(61) 99609-7400",
      tel: "+5561996097400",
      whatsapp: "5561996097400",
      note: "Orçamentos e reservas",
      featured: true,
    },
    {
      id: "fixo",
      label: "Fixo e WhatsApp",
      display: "(61) 3467-3763",
      tel: "+556134673763",
      whatsapp: "556134673763",
      note: "Atendimento comercial",
    },
    {
      id: "celular-2",
      label: "Telefone",
      display: "(61) 98537-8428",
      tel: "+5561985378428",
      note: "Ligações",
    },
    {
      id: "celular-3",
      label: "Telefone",
      display: "(61) 99161-0181",
      tel: "+5561991610181",
      note: "Ligações",
    },
  ],
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@cassiofestas",
      href: "https://www.instagram.com/cassiofestas/",
      icon: "instagram",
    },
    {
      id: "tiktok",
      label: "TikTok",
      handle: "@cassiofestas",
      href: "https://www.tiktok.com/@cassiofestas?_r=1&_t=ZS-9CB7tcMu7im",
      icon: "tiktok",
    },
  ],
};

export const mensagens = {
  default:
    "Olá! Vim pelo site da Cássio Festas e gostaria de solicitar um orçamento para minha festa.",
  catalog:
    "Olá! Vim pelo site da Cássio Festas e gostaria de um orçamento para a festa.",
  delivery:
    "Olá! Gostaria de saber se a Cássio Festas atende o endereço da minha festa no DF ou Entorno.",
  combo:
    "Olá! Vim pelo site da Cássio Festas e gostaria de um orçamento para um combo.",
} as const;

export const cartoesAceitos = [
  "Visa",
  "Mastercard",
  "Diners",
  "Amex",
  "Elo",
  "Hipercard",
] as const;
