import { mensagens } from "@/data/contatos";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { Icon } from "@/components/ui/Icon";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppLink(mensagens.default)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Cássio Festas pelo WhatsApp"
      className="group fixed bottom-4 right-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_38px_-14px_rgba(18,140,126,0.75)] transition hover:-translate-y-1 hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30 sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 whatsapp-pulse" />
      <Icon name="whatsapp" className="relative size-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-xs font-bold text-white opacity-0 shadow-soft transition group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">
        Fale com a gente
      </span>
    </a>
  );
}
