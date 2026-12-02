import * as links from "./affiliate-links";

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

const W90_MANUAL = "https://mais.wap.ind.br/produtos/ROBOT-W90/Robot-W90-Manual-REV.00.pdf";
const PAS26P_FICHA = "https://suporte.britania.com.br/hc/pt-br/article_attachments/45656094578580";
const S40C_PAGE = "https://www.mi.com/br/product/xiaomi-robot-vacuum-s40c/";

export const HOME_PRODUCTS: HomeProduct[] = [
  {
    id: "wap-robot-w90",
    name: "WAP Robot W90",
    brand: "WAP",
    category: "robo-aspirador",
    targetPrice: 350,
    specs: [
      ["Funções", "Varre, aspira e passa pano"],
      ["Modos", "Aleatório, espiral e cantos"],
      ["Bateria", "Li-Ion de 2.600 mAh, recarga em cerca de 4 horas"],
      ["Reservatório", "250 ml"],
      ["Como carrega", "Por cabo: não tem base e não volta sozinho para carregar"],
      ["Controle remoto ou app", "Não tem"],
      ["Tamanho e peso", "27 x 28,5 x 8 cm, 1,2 kg"],
      ["Garantia", "9 meses contratual + 3 meses legal"],
    ],
    sources: [{ label: "Manual do WAP Robot W90 (WAP)", url: W90_MANUAL }],
    links: { amazon: links.WAP_W90_AMAZON_URL, mercadoLivre: links.WAP_W90_ML_URL },
    checkedAt: "2026-12-02",
  },
  {
    id: "philco-pas26p",
    name: "Philco PAS26P",
    brand: "Philco",
    category: "robo-aspirador",
    targetPrice: 700,
    specs: [
      ["Funções", "Aspira e passa pano úmido"],
      ["Modos", "Aleatório, cantos, espiral e guiado pelo controle remoto"],
      ["Autonomia", "Até 110 minutos, recarga em 5 horas"],
      ["Reservatórios", "610 ml de pó e 200 ml de água"],
      ["Filtro", "HEPA"],
      ["Como carrega", "Base de carregamento, volta sozinho quando a bateria acaba"],
      ["Controle", "Controle remoto (não tem app)"],
      ["Sensores", "Antiqueda e de obstáculos"],
      ["Garantia", "1 ano"],
    ],
    sources: [{ label: "Ficha técnica do PAS26P (Britânia/Philco)", url: PAS26P_FICHA }],
    links: { amazon: links.PHILCO_PAS26P_AMAZON_URL, mercadoLivre: links.PHILCO_PAS26P_ML_URL },
    checkedAt: "2026-12-02",
  },
  {
    id: "xiaomi-robot-vacuum-s40c",
    name: "Xiaomi Robot Vacuum S40C",
    brand: "Xiaomi",
    category: "robo-aspirador",
    targetPrice: 1100,
    specs: [
      ["Funções", "Aspira e passa pano (3 níveis de água)"],
      ["Sucção", "Até 5.000 Pa (modo turbo)"],
      ["Navegação", "Laser (LDS), com mapa da casa salvo no app"],
      ["Reservatórios", "520 ml de pó e 260 ml de água"],
      ["App e voz", "Xiaomi Home; funciona com Alexa e Google Assistente"],
      ["Obstáculos", "Sobe degraus de até 20 mm (com o pano seco)"],
    ],
    sources: [{ label: "Página oficial do S40C (Xiaomi Brasil)", url: S40C_PAGE }],
    links: { amazon: links.XIAOMI_S40C_AMAZON_URL, mercadoLivre: links.XIAOMI_S40C_ML_URL },
    checkedAt: "2026-12-02",
  },
];

export function getHomeProduct(id: string): HomeProduct | undefined {
  return HOME_PRODUCTS.find((p) => p.id === id);
}
