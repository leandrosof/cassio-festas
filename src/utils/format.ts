import { contato } from "@/data/contatos";

export function getPhoneById(id: string) {
  return contato.phones.find((phone) => phone.id === id);
}

export function getCurrentYear() {
  return new Date().getFullYear();
}

export function getWhatsAppHref(phone: string) {
  return `https://wa.me/${phone}`;
}
