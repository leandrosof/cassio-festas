import { mensagens } from "@/data/contatos";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function FinalCta() {
  return (
    <section className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-12 text-center shadow-lift sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-20 size-72 rounded-full bg-sky/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-pink/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 dot-grid opacity-20"
          />

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-yellow ring-1 ring-white/10">
              <Icon name="balloon" className="size-3.5" />
              Alegria montada e pronta
            </span>
            <h2 className="mt-5 text-balance font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Sua festa merece a diversão que as crianças vão lembrar
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Conte com a Cássio Festas para escolher os brinquedos, montar tudo
              no seu espaço e acompanhar a festa com segurança.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href={buildWhatsAppLink(mensagens.default)}
                variant="whatsapp"
                size="lg"
                icon="whatsapp"
              >
                Pedir orçamento agora
              </ButtonLink>
              <a
                href="#brinquedos"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-base font-bold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20"
              >
                Rever catálogo
                <Icon name="arrow-right" className="size-5" />
              </a>
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
              DF e Entorno • Monitor incluso • Cartões aceitos
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
