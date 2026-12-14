"use client";

import { useEffect } from "react";
import { contato, mensagens } from "@/data/contatos";
import { navegacao } from "@/data/navegacao";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { cn } from "@/utils/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (open) {
      const focusable = document.querySelector<HTMLAnchorElement>(
        "#menu-mobile a, #menu-mobile button",
      );
      focusable?.focus();
    }
  }, [open]);

  return (
    <div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      inert={!open}
      aria-label="Menu de navegação"
      className={cn(
        "fixed inset-0 z-40 bg-white/98 px-4 pt-24 backdrop-blur-xl transition duration-300 lg:hidden",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-md flex-col gap-6 overflow-y-auto pb-10">
        <nav aria-label="Navegação mobile">
          <ul className="flex flex-col gap-1">
            {navegacao.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl font-medium text-ink transition hover:bg-sky-soft/60"
                >
                  {link.label}
                  <Icon name="arrow-right" className="size-5 text-sky" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-line">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
            Fale com a gente
          </p>
          <a
            href={`tel:${contato.phones[0].tel}`}
            className="mt-2 flex items-center gap-2 font-display text-xl font-semibold text-ink"
          >
            <Icon name="phone" className="size-5 text-sky" />
            {contato.phones[0].display}
          </a>
          <a
            href={`mailto:${contato.email}`}
            className="mt-2 flex items-center gap-2 break-all text-sm font-semibold text-ink-soft"
          >
            <Icon name="mail" className="size-4 text-pink" />
            {contato.email}
          </a>
        </div>

        <ButtonLink
          href={buildWhatsAppLink(mensagens.default)}
          variant="whatsapp"
          size="lg"
          icon="whatsapp"
          className="w-full"
          onClick={onClose}
        >
          Pedir orçamento no WhatsApp
        </ButtonLink>

        <div className="flex items-center justify-center gap-3">
          {contato.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} da Cássio Festas`}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-pink/40 hover:text-pink"
            >
              <Icon name={social.icon} className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
