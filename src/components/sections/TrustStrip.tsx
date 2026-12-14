import { Icon } from "@/components/ui/Icon";

const facts = [
  {
    title: "4 horas de festa",
    description: "Tempo de brinquedo com monitor incluso.",
    icon: "clock" as const,
    color: "bg-sky-soft text-sky-dark",
  },
  {
    title: "Montagem pontual",
    description: "Entrega e montagem no horário combinado.",
    icon: "truck" as const,
    color: "bg-yellow-soft text-amber-700",
  },
  {
    title: "Segurança primeiro",
    description: "Monitores treinados acompanham as crianças.",
    icon: "shield" as const,
    color: "bg-mint-soft text-emerald-700",
  },
  {
    title: "Cartões aceitos",
    description: "Crédito e débito das principais bandeiras.",
    icon: "credit-card" as const,
    color: "bg-pink-soft text-pink",
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Diferenciais da Cássio Festas" className="relative z-10 -mt-8">
      <div className="section-shell">
        <div className="grid gap-4 rounded-3xl border border-white/70 bg-white/95 p-5 shadow-lift backdrop-blur sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
          {facts.map((fact) => (
            <div key={fact.title} className="flex items-start gap-3">
              <span
                className={`inline-flex size-11 shrink-0 items-center justify-center rounded-2xl ${fact.color}`}
              >
                <Icon name={fact.icon} className="size-5" />
              </span>
              <span>
                <strong className="block font-display text-base font-semibold text-ink">
                  {fact.title}
                </strong>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                  {fact.description}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
