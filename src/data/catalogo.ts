import type { CategoryFilterId, Product } from "@/types";
import { classicos } from "./catalogo-classicos";
import { estrutura } from "./catalogo-estrutura";
import { inflaveis } from "./catalogo-inflaveis";
import { lanches } from "./catalogo-lanches";

export const produtos: Product[] = [
  ...inflaveis,
  ...classicos,
  ...lanches,
  ...estrutura,
];

export const produtosDestaque = produtos.filter((produto) => produto.featured);

export function getProdutosPorCategoria(
  categoria: CategoryFilterId,
): Product[] {
  if (categoria === "todos") {
    return produtos;
  }

  return produtos.filter((produto) => produto.category === categoria);
}
