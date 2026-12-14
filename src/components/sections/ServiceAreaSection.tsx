import { mensagens } from "@/data/contatos";
import { regioes } from "@/data/regioes";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceAreaSection() {
  return (
    <section
      id="atendimento"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-sky-soft/70 via-white to-yellow-soft/70 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-10 size-64 rounded-full bg-mint/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-72 rounded-full bg-pink/10 blur-3xl"
      />

      <div className="section-shell relative grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Área de atendimento"
            title={
              <>
                A festa vai até você em{" "}
                <span className="text-sky-dark">todo o DF e Entorno</span>
              </>
            }
            description="Entregamos e montamos em Planaltina-DF, Planaltina-GO, Sobradinho, Formosa, Águas Lindas, Valparaíso, Taguatinga, Ceilândia, Plano Piloto e região. Consulte a disponibilidade para o endereço da sua festa."
          />

          <ul className="mt-6 flex flex-wrap gap-2">
            {regioes.map((regiao) => (
              <li
                key={regiao.slug}
                className={
                  regiao.featured
                    ? "inline-flex items-center gap-1.5 rounded-full bg-pink-dark px-3.5 py-2 text-sm font-bold text-white shadow-sm"
                    : "inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-2 text-sm font-semibold text-ink-soft ring-1 ring-line"
                }
              >
                <Icon name="map-pin" className="size-3.5" />
                {regiao.name}
                <span className="text-[10px] font-extrabold text-white/90">
                  {regiao.uf}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm leading-relaxed text-muted">
            A entrega é combinada no orçamento conforme a localização. Não
            encontrou sua cidade? Chama no WhatsApp que verificamos para você.
          </p>

          <ButtonLink
            href={buildWhatsAppLink(mensagens.delivery)}
            variant="whatsapp"
            size="lg"
            icon="whatsapp"
            className="mt-6"
          >
            Consultar entrega no meu endereço
          </ButtonLink>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/80 p-6 shadow-lift backdrop-blur sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 dot-grid opacity-40"
            />
            <div className="relative flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                  Base da operação
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-ink">
                  Planaltina-DF
                </p>
              </div>
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-pink-soft text-pink-dark">
                <Icon name="map-pin" className="size-7" />
              </span>
            </div>

            <div className="relative mt-6 grid place-items-center rounded-[2rem] bg-gradient-to-br from-sky-soft via-white to-mint-soft p-6">
              <div className="relative flex size-52 items-center justify-center rounded-full border border-sky/20 bg-white/50 sm:size-60">
                <div className="absolute inset-6 rounded-full border border-dashed border-sky/25" />
                <div className="absolute inset-12 rounded-full border border-dashed border-pink/20" />
                <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-sky-deep shadow-sm">
                  DF
                </span>
                <span className="absolute bottom-8 left-4 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-pink-dark shadow-sm">
                  GO
                </span>
                <span className="absolute right-4 top-1/2 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-emerald-700 shadow-sm">
                  Entorno
                </span>
                <span className="inline-flex size-16 items-center justify-center rounded-full bg-pink-dark text-white shadow-[0_14px_30px_-12px_rgba(179,18,63,0.8)]">
                  <Icon name="party" className="size-8" />
                </span>
              </div>
            </div>

            <div className="relative mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                ["9+", "cidades atendidas"],
                ["DF", "e Entorno"],
                ["4h", "de festa"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white p-3 ring-1 ring-line">
                  <p className="font-display text-xl font-semibold text-ink">
                    {value}
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-muted">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <span className="absolute -right-3 -top-3 inline-flex size-14 rotate-12 items-center justify-center rounded-2xl bg-yellow text-ink shadow-soft animate-floaty">
            <Icon name="star" className="size-7" />
          </span>
        </div>
      </div>
    </section>
  );
}
