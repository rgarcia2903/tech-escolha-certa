import { createFileRoute } from "@tanstack/react-router";
import { MoneyPage, type MoneyPageProps } from "@/components/site/MoneyPage";

// Fichas: páginas oficiais da Mondial (AFN-40-BI e AFN-50-BI), conferidas em 03 e 04/12/2026.
// Tetos editoriais; não exibir preço de loja (política da Amazon).
const PAGE_TITLE = "Air fryer de 4 ou 5 litros: qual tamanho comprar?";
const PAGE_DESCRIPTION =
  "Air fryer de 4 litros ou de 5 litros? Veja quantas pessoas cada tamanho serve, a diferença de preço e qual comprar, com o exemplo da Mondial AFN-40-BI e AFN-50-BI.";

export const Route = createFileRoute("/air-fryer-4-ou-5-litros")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
  }),
  component: Page,
});

const PROPS: MoneyPageProps = {
  eyebrow: "Air fryers · Qual tamanho",
  title: "Air fryer de 4 ou 5 litros: qual comprar?",
  reviewedAt: "4 de dezembro de 2026",
  pageType: "money_air_fryer",
  pick: {
    productId: "mondial-afn-50-bi",
    label: "Na dúvida, 5 litros",
    why: "o litro a mais faz diferença para 3 pessoas ou mais e para assar um frango inteiro ou porções maiores. Para 1 ou 2 pessoas, a de 4 litros resolve e custa menos.",
  },
  items: [
    {
      productId: "mondial-afn-50-bi",
      role: "5 litros",
      highlight: "Para 3 a 5 pessoas",
      forWhom: "Família, ou quem cozinha porções maiores.",
      review:
        "A AFN-50-BI tem os mesmos recursos da AFN-40-BI (cesto quadrado, até 200 °C, timer de 60 minutos com aviso sonoro), com mais espaço e mais potência (1.900 W contra 1.500 W). Ocupa um pouco mais de bancada.",
      pros: ["Mais espaço no cesto", "1.900 W", "Cesto quadrado"],
      cons: ["Ocupa mais bancada", "Custa um pouco mais"],
    },
    {
      productId: "mondial-afn-40-bi",
      role: "4 litros",
      highlight: "Para 1 ou 2 pessoas",
      forWhom: "Quem mora sozinho, casal, cozinha pequena.",
      review:
        "A AFN-40-BI é suficiente para batata, frango e legumes de 1 ou 2 pessoas. É mais compacta e mais barata. Para família, você vai precisar fazer o preparo em duas levas.",
      pros: ["Mais barata", "Mais compacta"],
      cons: ["Pequena para família", "1.500 W"],
    },
  ],
  howToChoose: [
    {
      title: "Conte as pessoas que comem junto",
      text: "1 ou 2 pessoas: 4 litros. 3 a 5 pessoas: 5 litros. Mais de 5, ou quem quer assar peças grandes: 6 litros ou mais, como a Philips Walita Série 1000 XL.",
    },
    {
      title: "Cesto quadrado aproveita melhor o espaço",
      text: "Num cesto quadrado, os alimentos ficam em uma camada só. Por isso, 5 litros quadrados rendem mais do que parece.",
    },
    {
      title: "Meça a bancada",
      text: "Air fryer maior ocupa mais espaço e precisa de ar livre atrás e dos lados. Confira a medida no anúncio antes de comprar.",
    },
  ],
  faq: [
    {
      question: "Air fryer de 4 litros serve para quantas pessoas?",
      answer: "Para 1 ou 2 pessoas, no dia a dia. Para mais gente, você vai precisar de mais de uma leva.",
    },
    {
      question: "Air fryer de 5 litros serve para quantas pessoas?",
      answer: "Para 3 a 5 pessoas, em geral. Para famílias maiores, prefira 6 litros ou mais.",
    },
    {
      question: "Vale pagar mais pela de 5 litros?",
      answer:
        "Se em casa comem 3 pessoas ou mais, sim. Na Mondial, a AFN-50-BI vale até R$ 320 e a AFN-40-BI, até R$ 280.",
    },
  ],
  related: [
    { label: "Air fryer até R$ 400", to: "/air-fryer-ate-400-reais" },
    { label: "Melhor air fryer custo-benefício", to: "/melhor-air-fryer-custo-beneficio" },
  ],
};

function Page() {
  return <MoneyPage {...PROPS} />;
}
