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
  /** Formato para a ilustração genérica, quando difere do padrão da categoria. */
  illustration?: "air-fryer-forno";
};

const W90_MANUAL = "https://mais.wap.ind.br/produtos/ROBOT-W90/Robot-W90-Manual-REV.00.pdf";
const PAS26P_FICHA = "https://suporte.britania.com.br/hc/pt-br/article_attachments/45656094578580";
const S40C_PAGE = "https://www.mi.com/br/product/xiaomi-robot-vacuum-s40c/";
const AFN40_PAGE = "https://www.mondial.com.br/fritadeira-sem-oleo-air-fryer-4-litros-afn-40-bi-mondial/p";
const AFN50_PAGE = "https://www.mondial.com.br/fritadeira-sem-oleo-air-fryer-5l-mondial-preto-inox-1900w-afn-50-bi/p";
const NA130_PAGE = "https://www.walita.com.br/fritadeira-airfryer-serie-1000-xl-philips-walita-preta-1700w-na130-na130_00/p";
const PFR2200P_FICHA = "https://suporte.britania.com.br/hc/pt-br/article_attachments/45667040943892";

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
  {
    id: "mondial-afn-40-bi",
    name: "Mondial Family AFN-40-BI",
    brand: "Mondial",
    category: "air-fryer",
    targetPrice: 280,
    specs: [
      ["Capacidade", "4 litros, cesto quadrado"],
      ["Potência", "1.500 W"],
      ["Temperatura", "Até 200 °C"],
      ["Timer", "60 minutos, com aviso sonoro e desligamento automático"],
      ["Limpeza", "Cuba e cesto removíveis, antiaderente Duraflon"],
      ["Garantia", "1 ano"],
    ],
    sources: [{ label: "Página oficial da AFN-40-BI (Mondial)", url: AFN40_PAGE }],
    links: { amazon: links.MONDIAL_AFN40BI_AMAZON_URL, mercadoLivre: links.MONDIAL_AFN40BI_ML_URL },
    checkedAt: "2026-12-03",
  },
  {
    id: "walita-na130",
    name: "Philips Walita Série 1000 XL (NA130)",
    brand: "Philips Walita",
    category: "air-fryer",
    targetPrice: 380,
    specs: [
      ["Capacidade", "6,2 litros (até 1,2 kg de alimento), para 1 a 6 pessoas"],
      ["Potência", "1.700 W"],
      ["Temperatura", "80 a 200 °C"],
      ["Timer", "60 minutos, com desligamento automático"],
      ["Limpeza", "Grelha removível e antiaderente; peças removíveis vão à lava-louças"],
      ["Garantia", "2 anos"],
    ],
    sources: [{ label: "Página oficial da NA130 (Philips Walita)", url: NA130_PAGE }],
    links: { amazon: links.WALITA_NA130_AMAZON_URL, mercadoLivre: links.WALITA_NA130_ML_URL },
    checkedAt: "2026-12-03",
  },
  {
    id: "philco-pfr2200p",
    name: "Philco Air Fry Oven PFR2200P",
    brand: "Philco",
    category: "air-fryer",
    targetPrice: 450,
    specs: [
      ["Capacidade", "12 litros (forno), cesto de 3,5 litros"],
      ["Potência", "1.800 W"],
      ["Temperatura", "80 a 200 °C; desidratar de 30 a 80 °C"],
      ["Timer", "90 minutos, com desligamento automático"],
      ["Painel", "Digital, 9 funções pré-programadas"],
      ["Acessórios", "2 assadeiras perfuradas, cesto antiaderente e bandeja coletora"],
      ["Tomada", "127 V pede tomada de 16 A; 220 V, tomada de 10 A"],
      ["Garantia", "1 ano"],
    ],
    sources: [{ label: "Ficha técnica do PFR2200P (Britânia/Philco)", url: PFR2200P_FICHA }],
    links: { amazon: links.PHILCO_PFR2200P_AMAZON_URL, mercadoLivre: links.PHILCO_PFR2200P_ML_URL },
    checkedAt: "2026-12-03",
    illustration: "air-fryer-forno",
  },
  {
    id: "mondial-afn-50-bi",
    name: "Mondial Grand Family AFN-50-BI",
    brand: "Mondial",
    category: "air-fryer",
    targetPrice: 320,
    specs: [
      ["Capacidade", "5 litros, cesto quadrado"],
      ["Potência", "1.900 W"],
      ["Temperatura", "Até 200 °C"],
      ["Timer", "60 minutos, com aviso sonoro e desligamento automático"],
      ["Limpeza", "Cuba e cesto removíveis, antiaderente Duraflon"],
      ["Garantia", "1 ano"],
    ],
    sources: [{ label: "Página oficial da AFN-50-BI (Mondial)", url: AFN50_PAGE }],
    links: { amazon: links.MONDIAL_AFN50BI_AMAZON_URL, mercadoLivre: links.MONDIAL_AFN50BI_ML_URL },
    checkedAt: "2026-12-04",
  },
];

export function getHomeProduct(id: string): HomeProduct | undefined {
  return HOME_PRODUCTS.find((p) => p.id === id);
}
