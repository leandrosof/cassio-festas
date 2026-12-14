import Image from "next/image";
import type { Accent, Product } from "@/types";
import { categoriaPorId } from "@/data/categorias";
import { buildProductWhatsAppLink } from "@/utils/whatsapp";
import { Badge } from "./Badge";
import { ButtonLink } from "./Button";
import { Icon } from "./Icon";

const categoryAccent: Record<Product["category"], Accent> = {
  inflaveis: "sky",
  classicos: "mint",
  lanches: "yellow",
  estrutura: "pink",
};

const categoryGradient: Record<Product["category"], string> = {
  inflaveis: "from-sky-soft via-white to-yellow-soft",
  classicos: "from-mint-soft via-white to-sky-soft",
  lanches: "from-yellow-soft via-white to-pink-soft",
  estrutura: "from-pink-soft via-white to-yellow-soft",
};

const categoryTint: Record<Product["category"], string> = {
  inflaveis: "text-sky-dark",
  classicos: "text-emerald-700",
  lanches: "text-amber-600",
  estrutura: "text-pink",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const categoria = categoriaPorId[product.category];
  const accent = categoryAccent[product.category];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/80 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.alt ?? product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`relative flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br px-4 text-center ${categoryGradient[product.category]}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 dot-grid opacity-50"
            />
            <span className="relative inline-flex size-20 items-center justify-center rounded-3xl bg-white/85 text-ink shadow-soft ring-1 ring-white/60 transition duration-300 group-hover:scale-105">
              <Icon
                name={categoria.icon}
                className={`size-10 ${categoryTint[product.category]}`}
                strokeWidth={1.6}
              />
            </span>
            <span className="relative max-w-[85%] font-display text-lg font-semibold leading-tight text-ink/80">
              {product.name}
            </span>
            <span className="relative text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">
              Consulte disponibilidade
            </span>
            <span className="absolute bottom-3 left-4 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/30">
              Cássio Festas
            </span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/25 to-transparent" />
        <div className="absolute left-3 top-3">
          <Badge accent={accent}>{categoria.shortLabel}</Badge>
        </div>
        {product.badge ? (
          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-ink shadow-sm backdrop-blur">
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div>
          <h3 className="font-display text-xl font-semibold leading-tight text-ink">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {product.description}
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5">
          {product.highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-ink-soft ring-1 ring-line"
            >
              {highlight}
            </li>
          ))}
        </ul>

        <ButtonLink
          href={buildProductWhatsAppLink(product.name)}
          variant="whatsapp"
          size="sm"
          icon="whatsapp"
          className="mt-auto w-full"
          aria-label={`Cotar no WhatsApp: ${product.name}`}
        >
          Cotar no WhatsApp
        </ButtonLink>
      </div>
    </article>
  );
}
