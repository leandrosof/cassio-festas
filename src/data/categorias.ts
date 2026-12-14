import type { Category, CategoryFilterId, IconName } from "@/types";

export const categorias: Category[] = [
  {
    id: "inflaveis",
    label: "Infláveis & Aquáticos",
    shortLabel: "Infláveis",
    description:
      "Tobogãs, castelinhos, piscinas de bolinhas e brinquedos que gastam energia.",
    icon: "balloon",
  },
  {
    id: "classicos",
    label: "Clássicos & Jogos",
    shortLabel: "Clássicos",
    description:
      "Cama elástica, totó, ping pong, air game e diversão para todas as idades.",
    icon: "gamepad",
  },
  {
    id: "lanches",
    label: "Lanches & Barracas",
    shortLabel: "Lanches",
    description:
      "Algodão doce, pipoca, crepes e barraquinha para deixar a festa ainda mais gostosa.",
    icon: "utensils",
  },
  {
    id: "estrutura",
    label: "Mesas & Estrutura",
    shortLabel: "Estrutura",
    description:
      "Mesas, cadeiras, freezer, fritadeira e equipamentos para o evento funcionar bem.",
    icon: "table",
  },
];

export const filtrosCategoria: Array<{
  id: CategoryFilterId;
  label: string;
  icon: IconName;
}> = [
  { id: "todos", label: "Todos", icon: "sparkles" },
  ...categorias.map((categoria) => ({
    id: categoria.id,
    label: categoria.shortLabel,
    icon: categoria.icon,
  })),
];

export const categoriaPorId = Object.fromEntries(
  categorias.map((categoria) => [categoria.id, categoria]),
) as Record<Category["id"], Category>;
