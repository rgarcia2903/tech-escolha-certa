/**
 * Catálogo de "tecnologia para casa" (robôs aspiradores, eletroportáteis). Fica separado do catálogo
 * de celulares (product-catalog.ts), que tem campos próprios de celular.
 *
 * Regras (as mesmas dos celulares):
 * - Ficha técnica só com dado conferido em fonte oficial (site/manual do fabricante ou anúncio oficial
 *   da marca). Dado sem fonte fica de fora.
 * - Não mostrar preço de loja. `targetPrice` é o teto editorial: até quanto a compra compensa.
 * - Links de afiliado ficam em affiliate-links.ts, para o verificador mensal conferir.
 */

export type HomeCategory = "robo-aspirador" | "air-fryer" | "aspirador-vertical" | "purificador-de-ar" | "cafeteira";

export const HOME_CATEGORY_LABEL: Record<HomeCategory, string> = {
  "robo-aspirador": "Robôs aspiradores",
  "air-fryer": "Air fryers",
  "aspirador-vertical": "Aspiradores verticais",
  "purificador-de-ar": "Purificadores de ar",
  cafeteira: "Cafeteiras",
};

export type HomeProduct = {
  id: string;
  name: string;
  brand: string;
  category: HomeCategory;
  /** Teto editorial em reais: até quanto vale pagar. */
  targetPrice: number;
  /** Pares [característica, valor], só com dado conferido na fonte. */
  specs: [string, string][];
  sources: { label: string; url: string }[];
  links: { amazon?: string; mercadoLivre?: string };
  /** Data da última conferência da ficha (AAAA-MM-DD). */
  checkedAt: string;
};

export const HOME_PRODUCTS: HomeProduct[] = [];

export function getHomeProduct(id: string): HomeProduct | undefined {
  return HOME_PRODUCTS.find((p) => p.id === id);
}
