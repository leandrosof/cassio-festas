import type { Product } from "@/types";

export const estrutura: Product[] = [
  {
    id: "mesas-e-cadeiras",
    name: "Jogos de Mesas e Cadeiras",
    slug: "mesas-e-cadeiras",
    category: "estrutura",
    description:
      "Conjuntos para acomodar os convidados com conforto, com opção de toalha ou forro para deixar tudo mais bonito.",
    highlights: ["Com ou sem toalha", "Para convidados"],
    featured: true,
  },
  {
    id: "freezer",
    name: "Freezer",
    slug: "freezer",
    category: "estrutura",
    description:
      "Mantenha bebidas e alimentos geladinhos durante toda a festa, sem preocupação com o calor.",
    highlights: ["Mantém gelado", "Prático"],
  },
  {
    id: "fritadeira",
    name: "Fritadeira",
    slug: "fritadeira",
    category: "estrutura",
    description:
      "Equipamento para preparar salgadinhos e petiscos crocantes durante o evento.",
    highlights: ["Para salgados", "Uso no evento"],
  },
  {
    id: "compressor",
    name: "Compressor",
    slug: "compressor",
    category: "estrutura",
    description:
      "Compressor de ar para manter os infláveis firmes e seguros durante toda a festa.",
    highlights: ["Suporte aos infláveis", "Segurança"],
  },
];
