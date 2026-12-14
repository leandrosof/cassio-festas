import type { Product } from "@/types";

export const lanches: Product[] = [
  {
    id: "algodao-doce",
    name: "Algodão Doce",
    slug: "algodao-doce",
    category: "lanches",
    description:
      "Máquina e insumos para algodão doce fresquinho durante a festa. Doce e colorido do jeito que a criançada ama.",
    highlights: ["Feito na hora", "Sucesso com as crianças"],
    featured: true,
  },
  {
    id: "pipoca",
    name: "Pipoca",
    slug: "pipoca",
    category: "lanches",
    description:
      "Pipoca quentinha e crocante saindo na hora, para deixar a festa com cheirinho de cinema.",
    highlights: ["Feita na hora", "Para todas as idades"],
  },
  {
    id: "crepes",
    name: "Crepes",
    slug: "crepes",
    category: "lanches",
    description:
      "Estação de crepes doces para agradar todo mundo e deixar o cardápio da festa ainda mais especial.",
    highlights: ["Preparado no evento", "Doces"],
  },
  {
    id: "barraquinha",
    name: "Barraquinha",
    slug: "barraquinha",
    category: "lanches",
    description:
      "Barraca colorida para distribuir guloseimas e lembrancinhas, com opção de monitora para cuidar de tudo.",
    highlights: ["Com ou sem monitora", "Visual festivo"],
    badge: "Com ou sem monitora",
  },
];
