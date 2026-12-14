import type { IconName } from "./ui";

export interface PhoneContact {
  id: string;
  label: string;
  display: string;
  tel: string;
  whatsapp?: string;
  note?: string;
  featured?: boolean;
}

export interface SocialLink {
  id: "instagram" | "tiktok";
  label: string;
  handle: string;
  href: string;
  icon: IconName;
}

export interface SiteContact {
  phones: PhoneContact[];
  email: string;
  socials: SocialLink[];
  whatsappPrimary: string;
}
