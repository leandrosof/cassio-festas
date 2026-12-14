import { WHATSAPP_PRIMARY } from "@/data/contatos";

export function buildWhatsAppLink(
  message: string,
  phone: string = WHATSAPP_PRIMARY,
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildProductMessage(productName: string) {
  return `Olá! Gostaria de um orçamento para: ${productName}`;
}

export function buildComboMessage(comboName: string) {
  return `Olá! Gostaria de um orçamento para o ${comboName}`;
}

export function buildProductWhatsAppLink(productName: string) {
  return buildWhatsAppLink(buildProductMessage(productName));
}

export function buildComboWhatsAppLink(comboName: string) {
  return buildWhatsAppLink(buildComboMessage(comboName));
}
