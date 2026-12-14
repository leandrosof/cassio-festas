"use client";

import type { CategoryFilterId } from "@/types";
import { filtrosCategoria } from "@/data/categorias";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";

interface CategoryFilterProps {
  active: CategoryFilterId;
  onChange: (categoria: CategoryFilterId) => void;
  counts: Record<CategoryFilterId, number>;
}

export function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filtrar brinquedos por categoria"
      className="flex flex-wrap justify-center gap-2 py-2"
    >
      {filtrosCategoria.map((filtro) => {
        const isActive = active === filtro.id;

        return (
          <button
            key={filtro.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filtro.id)}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky/30",
              isActive
                ? "bg-ink text-white shadow-soft"
                : "border border-line bg-white text-ink-soft hover:-translate-y-0.5 hover:border-sky/40 hover:text-ink",
            )}
          >
            <Icon name={filtro.icon} className="size-4" />
            {filtro.label}
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums",
                isActive ? "bg-white/15 text-white" : "bg-slate-100 text-ink-soft",
              )}
            >
              {counts[filtro.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
