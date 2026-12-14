import Image from "next/image";
import { mensagens } from "@/data/contatos";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const heroImages = [
  {
    src: "/images/brinquedos/castelinho-inflavel-com-escorregador-g.webp",
    alt: "Castelinho inflável com escorregador montado para festa infantil",
    priority: true,
  },
  {
    src: "/images/brinquedos/cama-elastica-g.webp",
    alt: "Cama elástica com rede de proteção em festa no quintal",
    priority: false,
  },
  {
    src: "/images/brinquedos/toboga-premium.webp",
    alt: "Tobogã inflável premium colorido montado no gramado",
    priority: false,
  },
];

const quickFacts = [
  "Monitor incluso",
  "4 horas de festa",
  "Entrega e montagem",
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="hero-bg relative overflow-hidden scroll-mt-24 pb-16 pt-10 sm:pb-20 sm:pt-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 size-72 rounded-full bg-sky/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 size-80 rounded-full bg-pink/10 blur-3xl"
      />

      <div className="section-shell relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <div className="relative z-10 min-w-0">
          <Badge accent="pink" className="mb-5">
            <Icon name="map-pin" className="size-3.5" />
            Planaltina-DF • todo o DF e Entorno
          </Badge>

          <h1 className="max-w-full break-words text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl xl:text-6xl">
            Aluguel de brinquedos para festas{" "}
            <span className="relative inline-block text-sky-dark">
              inesquecíveis
              <svg
                aria-hidden="true"
                viewBox="0 0 220 16"
                className="absolute -bottom-2 left-0 w-full text-yellow"
              >
                <path
                  d="M4 11c48-7 111-9 212-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            no DF e Entorno
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Infláveis, tobogãs, camas elásticas, piscina de bolinhas, mesas e
            estrutura para festas infantis e eventos. A gente entrega, monta e
            acompanha a diversão com{" "}
            <strong className="font-bold text-ink">monitores treinados</strong>.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={buildWhatsAppLink(mensagens.default)}
              variant="whatsapp"
              size="lg"
              icon="whatsapp"
            >
              Montar meu orçamento
            </ButtonLink>
            <ButtonLink
              href="#brinquedos"
              variant="secondary"
              size="lg"
              icon="arrow-right"
              iconPosition="right"
            >
              Ver brinquedos
            </ButtonLink>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
            {quickFacts.map((fact) => (
              <li
                key={fact}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft"
              >
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-mint-soft text-emerald-700">
                  <Icon name="check" className="size-3.5" strokeWidth={2.6} />
                </span>
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-0">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem] border-[6px] border-white bg-slate-100 shadow-lift">
              <Image
                src={heroImages[0].src}
                alt={heroImages[0].alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold text-ink shadow-sm backdrop-blur">
                  Castelinho com escorregador
                </span>
                <span className="hidden rounded-full bg-pink-dark px-3 py-1.5 text-xs font-extrabold text-white shadow-sm sm:inline-flex">
                  Mais pedido
                </span>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border-4 border-white bg-slate-100 shadow-soft">
              <Image
                src={heroImages[1].src}
                alt={heroImages[1].alt}
                fill
                sizes="(max-width: 1024px) 50vw, 24vw"
                className="object-cover"
              />
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border-4 border-white bg-slate-100 shadow-soft">
              <Image
                src={heroImages[2].src}
                alt={heroImages[2].alt}
                fill
                sizes="(max-width: 1024px) 50vw, 24vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="absolute -left-3 bottom-28 z-10 hidden rounded-2xl bg-white px-4 py-3 shadow-lift ring-1 ring-line sm:block lg:-left-6">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-mint-soft text-emerald-700">
                <Icon name="shield" className="size-5" />
              </span>
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-muted">
                  Segurança
                </span>
                <span className="block font-display text-sm font-semibold text-ink">
                  Monitor incluso
                </span>
              </span>
            </div>
          </div>

          <Icon
            name="star"
            className="absolute -right-2 -top-4 size-9 rotate-12 text-yellow animate-floaty"
          />
          <Icon
            name="balloon"
            className="absolute -bottom-4 right-6 size-9 text-pink animate-floaty-delay"
          />
        </div>
      </div>
    </section>
  );
}
