import type { Combo } from "@/types";

export const combos: Combo[] = [
  {
    id: "combo-festa-infantil",
    name: "Combo Festa Infantil",
    tagline: "O clássico que nunca falha",
    description:
      "A combinação perfeita para uma festa completa, com brinquedos queridinhos e espaço para todo mundo.",
    items: [
      "Castelinho inflável com escorregador",
      "Piscina de bolinhas",
      "Cama elástica",
      "Mesas e cadeiras para os convidados",
    ],
    image: "/images/brinquedos/castelinho-inflavel-com-escorregador-g-02.webp",
    alt: "Castelinho inflável com escorregador montado para festa infantil",
    accent: "pink",
  },
  {
    id: "combo-calor-piscina",
    name: "Combo Calor & Piscina",
    tagline: "Para os dias mais quentes",
    description:
      "Água, bolinhas e muita energia para refrescar a festa e manter a criançada entretida por horas.",
    items: [
      "Toboágua com piscina",
      "Futebol de sabão",
      "Piscina de bolinhas inflável",
      "Barraquinha de algodão doce",
    ],
    image: "/images/brinquedos/toboga-premium.webp",
    alt: "Tobogã inflável premium para festa de verão",
    accent: "sky",
  },
  {
    id: "combo-festa-completa",
    name: "Combo Festa Completa",
    tagline: "Brinquedos + lanches + estrutura",
    description:
      "Resolva a festa em um só pedido: diversão, comida gostosa e conforto para os convidados.",
    items: [
      "Dois brinquedos infláveis à sua escolha",
      "Algodão doce e pipoca",
      "Mesas e cadeiras",
      "Barraquinha para as guloseimas",
    ],
    image: "/images/brinquedos/centopeia-gigante.webp",
    alt: "Brinquedo inflável gigante para festa completa",
    accent: "mint",
  },
];
