"use client";

import { useEffect, useState } from "react";
import { mensagens } from "@/data/contatos";
import { navegacao } from "@/data/navegacao";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { cn } from "@/utils/cn";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b border-transparent bg-white/85 backdrop-blur-xl transition duration-300",
          scrolled && "border-line/80 bg-white/95 shadow-[0_12px_30px_-24px_rgba(30,41,59,0.45)]",
        )}
      >
        <div className="section-shell flex h-20 items-center justify-between gap-4">
          <a
            href="#inicio"
            className="rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky/30"
          >
            <Logo priority />
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navegacao.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink-soft transition hover:bg-sky-soft/60 hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky/30"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <ButtonLink
                href={buildWhatsAppLink(mensagens.default)}
                variant="whatsapp"
                size="sm"
                icon="whatsapp"
              >
                Orçamento no WhatsApp
              </ButtonLink>
            </div>

            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:border-sky/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky/30 lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}


