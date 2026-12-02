/**
 * Modelos cujo anúncio do nosso link no Mercado Livre estava abaixo do preço-alvo (teto editorial de
 * src/lib/fair-prices.ts) na última conferência do verificador de links (log "[R$ x / teto R$ y]").
 * Não mostra preço de loja: só diz que estava abaixo do teto. Atualizar a cada rodada do verificador
 * (dia 1º de cada mês ou sob demanda) e tirar quem subir. Usado na home e na página de Black Friday.
 */
export const BELOW_TARGET = {
  checkedAt: "01/12",
  items: [
    { productId: "galaxy-a07", reviewPath: "/review/galaxy-a07" },
    { productId: "galaxy-a37-5g", reviewPath: "/review/galaxy-a37-5g" },
    { productId: "edge-60-fusion", reviewPath: "/review/edge-60-fusion" },
    { productId: "moto-g86-5g", reviewPath: "/review/moto-g86-5g" },
    { productId: "galaxy-s25", reviewPath: "/review/galaxy-s25" },
    { productId: "galaxy-s26", reviewPath: "/review/galaxy-s26" },
    { productId: "galaxy-s25-ultra", reviewPath: "/comparativo/galaxy-s26-ultra-vs-galaxy-s25-ultra" },
    { productId: "galaxy-s26-ultra", reviewPath: "/review/galaxy-s26-ultra" },
  ],
};
