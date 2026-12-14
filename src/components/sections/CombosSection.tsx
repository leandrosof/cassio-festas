import Image from "next/image";
import type { Accent } from "@/types";
import { combos } from "@/data/combos";
import { buildComboWhatsAppLink } from "@/utils/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const accentStyles: Record<
  Accent,
  { chip: string; ring: string; glow: string; dot: string }
> = {
  pink: {
    chip: "bg-pink-soft text-pink-dark",
    ring: "hover:border-pink/40",
    glow: "from-pink/15",
    dot: "bg-pink",
  },
  sky: {
    chip: "bg-sky-soft text-sky-deep",
    ring: "hover:border-sky/40",
    glow: "from-sky/15",
    dot: "bg-sky",
  },
  mint: {
    chip: "bg-mint-soft text-emerald-700",
    ring: "hover:border-mint/40",
    glow: "from-mint/15",
    dot: "bg-mint",
  },
  yellow: {
    chip: "bg-yellow-soft text-amber-700",
    ring: "hover:border-yellow/50",
    glow: "from-yellow/20",
    dot: "bg-yellow",
  },
};

export function CombosSection() {
  return (
    <section id="combos" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Combos sugeridos"
          title={
            <>
              Uma festa completa,{" "}
              <span className="text-pink">do jeitinho que você imaginou</span>
            </>
          }
          description="Selecionamos combinações que funcionam de verdade. Todos podem ser personalizados com os brinquedos e lanches que você preferir."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {combos.map((combo) => {
            const accent = accentStyles[combo.accent];

            return (
              <article
                key={combo.id}
                className={`group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line/80 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift ${accent.ring}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  {combo.image ? (
                    <Image
                      src={combo.image}
                      alt={combo.alt ?? combo.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-50">
                      <Icon name="party" className="size-16 text-slate-300" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-extrabold ${accent.chip}`}
                  >
                    {combo.tagline}
                  </span>
                  <h3 className="absolute bottom-4 left-4 right-4 font-display text-2xl font-semibold text-white drop-shadow-sm">
                    {combo.name}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-5">
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {combo.description}
                  </p>

                  <ul className="space-y-2.5">
                    {combo.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm font-medium text-ink-soft"
                      >
                        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-mint-soft text-emerald-700">
                          <Icon name="check" className="size-3" strokeWidth={2.8} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-2">
                    <ButtonLink
                      href={buildComboWhatsAppLink(combo.name)}
                      variant="whatsapp"
                      size="md"
                      icon="whatsapp"
                      className="w-full"
                      aria-label={`Cotar este combo: ${combo.name}`}
                    >
                      Cotar este combo
                    </ButtonLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Precisa de algo diferente?{" "}
          <a
            href="#contato"
            className="font-bold text-sky-deep transition hover:text-sky-dark"
          >
            Fale com a gente
          </a>{" "}
          e montamos um combo sob medida.
        </p>
      </div>
    </section>
  );
}
