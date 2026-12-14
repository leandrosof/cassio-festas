import { beneficios } from "@/data/beneficios";
import { mensagens } from "@/data/contatos";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const accentStyles = {
  sky: "bg-sky-soft text-sky-dark",
  yellow: "bg-yellow-soft text-amber-700",
  mint: "bg-mint-soft text-emerald-700",
  pink: "bg-pink-soft text-pink",
} as const;

export function BenefitsSection() {
  return (
    <section id="beneficios" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Do primeiro contato à montagem"
          title={
            <>
              Festa bonita, segura e{" "}
              <span className="text-mint-dark">sem dor de cabeça</span>
            </>
          }
          description="A Cássio Festas cuida de cada detalhe para você receber os convidados e aproveitar a festa com a família."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map((beneficio) => (
            <article
              key={beneficio.id}
              className="group relative overflow-hidden rounded-3xl border border-line/80 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span
                className={`inline-flex size-12 items-center justify-center rounded-2xl ${accentStyles[beneficio.accent]}`}
              >
                <Icon name={beneficio.icon} className="size-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                {beneficio.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {beneficio.description}
              </p>
            </article>
          ))}
        </div>

        <div className="relative mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-mint-soft via-white to-sky-soft p-6 ring-1 ring-emerald-100 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-mint/15 blur-2xl"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Badge accent="mint">Período de festa</Badge>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl">
                4 horas de brinquedo + monitor incluso para a segurança das
                crianças
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                Nossos brinquedos contam com acompanhamento durante o período
                de festa. Também aceitamos cartões de crédito e débito das
                principais bandeiras.
              </p>
            </div>
            <ButtonLink
              href={buildWhatsAppLink(mensagens.default)}
              variant="whatsapp"
              size="lg"
              icon="whatsapp"
              className="shrink-0"
            >
              Quero garantir a diversão
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
