"use client";

import { useMemo, useState } from "react";
import type { CategoryFilterId } from "@/types";
import { produtos } from "@/data/catalogo";
import { mensagens } from "@/data/contatos";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { CategoryFilter } from "@/components/ui/CategoryFilter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";

export function CatalogSection() {
  const [active, setActive] = useState<CategoryFilterId>("todos");

  const counts = useMemo(() => {
    const base = {
      todos: produtos.length,
      inflaveis: 0,
      classicos: 0,
      lanches: 0,
      estrutura: 0,
    } satisfies Record<CategoryFilterId, number>;

    for (const produto of produtos) {
      base[produto.category] += 1;
    }

    return base;
  }, []);

  const filtered = useMemo(
    () =>
      active === "todos"
        ? produtos
        : produtos.filter((produto) => produto.category === active),
    [active],
  );

  return (
    <section
      id="brinquedos"
      className="scroll-mt-24 bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="section-shell">
        <SectionHeading
          eyebrow="Catálogo de locação"
          title={
            <>
              Escolha a diversão da{" "}
              <span className="text-sky-dark">sua festa</span>
            </>
          }
          description="Da primeira brincadeira ao último salgadinho: brinquedos, jogos, lanches e estrutura para festas infantis e eventos em todo o DF e Entorno."
        />

        <div className="mt-8">
          <CategoryFilter active={active} onChange={setActive} counts={counts} />
        </div>

        <p
          aria-live="polite"
          className="mt-4 text-center text-sm font-semibold text-muted"
        >
          {filtered.length}{" "}
          {filtered.length === 1 ? "opção disponível" : "opções disponíveis"}{" "}
          para o seu evento
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <div key={product.id} className="animate-fade-up">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-dashed border-sky/30 bg-sky-soft/40 p-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-semibold text-ink-soft sm:text-base">
            Quer montar uma combinação personalizada? A gente ajuda a escolher
            os brinquedos ideais para o seu espaço.
          </p>
          <ButtonLink
            href={buildWhatsAppLink(mensagens.catalog)}
            variant="whatsapp"
            size="md"
            icon="whatsapp"
            className="shrink-0"
          >
            Pedir ajuda no WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
