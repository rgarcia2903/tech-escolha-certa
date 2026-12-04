import { createFileRoute } from "@tanstack/react-router";
import { MoneyPage, type MoneyPageProps } from "@/components/site/MoneyPage";

// Fichas só de fonte oficial (Mondial e Philips Walita), conferidas em 03 e 04/12/2026.
// Tetos editoriais; não exibir preço de loja (política da Amazon).
const PAGE_TITLE = "Air fryer até R$ 400 em 2026: as 3 melhores para comprar";
const PAGE_DESCRIPTION =
  "Melhor air fryer até R$ 400: Philips Walita Série 1000 XL, Mondial Grand Family AFN-50-BI e Mondial AFN-40-BI. Veja qual tamanho serve para a sua casa e até quanto pagar em cada uma.";

export const Route = createFileRoute("/air-fryer-ate-400-reais")({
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
  eyebrow: "Air fryers · Até R$ 400",
  title: "Melhor air fryer até R$ 400",
  reviewedAt: "4 de dezembro de 2026",
  pageType: "money_air_fryer",
  pick: {
    productId: "walita-na130",
    why: "é a maior das três (6,2 litros), tem peças que vão à lava-louças e 2 anos de garantia. Se quiser gastar menos, a Mondial AFN-50-BI tem 5 litros e vale até R$ 320.",
  },
  items: [
    {
      productId: "walita-na130",
      role: "Melhor até R$ 400",
      highlight: "6,2 litros, lava-louças e 2 anos de garantia",
      forWhom: "Família de até 6 pessoas.",
      review:
        "A Série 1000 XL cabe até 1,2 kg de alimento e é simples de usar: temperatura de 80 a 200 °C e timer de 60 minutos. A garantia de 2 anos é o dobro da Mondial.",
      pros: ["Maior capacidade da lista", "Peças removíveis vão à lava-louças", "2 anos de garantia"],
      cons: ["Sem painel digital", "A mais cara das três"],
    },
    {
      productId: "mondial-afn-50-bi",
      role: "Mais litros pelo menor preço",
      highlight: "5 litros, cesto quadrado e 1.900 W",
      forWhom: "Família de 3 a 5 pessoas que quer economizar.",
      review:
        "A Grand Family AFN-50-BI é a versão maior da Mondial: 5 litros com cesto quadrado, que espalha melhor os alimentos. É a mais potente das três (1.900 W) e desliga sozinha com aviso sonoro no fim do timer.",
      pros: ["5 litros por menos que a Walita", "Cesto quadrado", "1.900 W"],
      cons: ["Garantia de 1 ano", "Sem painel digital"],
    },
    {
      productId: "mondial-afn-40-bi",
      role: "Para 1 ou 2 pessoas",
      highlight: "4 litros, a mais barata",
      forWhom: "Quem mora sozinho ou casal.",
      review:
        "A AFN-40-BI tem os mesmos recursos da AFN-50-BI num tamanho menor: 4 litros, cesto quadrado, até 200 °C e timer de 60 minutos. Para família, prefira uma das outras duas.",
      pros: ["Menor preço", "Ocupa pouco espaço"],
      cons: ["Pequena para família", "Garantia de 1 ano"],
    },
  ],
  howToChoose: [
    {
      title: "Escolha pelo tamanho da família",
      text: "4 litros para 1 ou 2 pessoas, 5 litros para até 4 ou 5, 6 litros ou mais para famílias maiores.",
    },
    {
      title: "Garantia mais longa pesa no custo-benefício",
      text: "A Walita tem 2 anos de garantia; as Mondial, 1 ano. Em aparelho de uso diário, isso conta.",
    },
    {
      title: "Confira a voltagem no anúncio",
      text: "Os três modelos são vendidos em versões de 127 V e de 220 V, em anúncios separados.",
    },
  ],
  faq: [
    {
      question: "Qual a melhor air fryer até R$ 400?",
      answer:
        "A Philips Walita Série 1000 XL (NA130): 6,2 litros, lava-louças e 2 anos de garantia. Vale a pena até R$ 380.",
    },
    {
      question: "Qual a melhor air fryer até R$ 300?",
      answer:
        "A Mondial AFN-40-BI (4 litros, até R$ 280) para 1 ou 2 pessoas. Para família, a Mondial AFN-50-BI (5 litros) vale até R$ 320.",
    },
    {
      question: "Air fryer Mondial ou Philips Walita?",
      answer:
        "A Mondial custa menos e tem cesto quadrado; a Walita tem mais capacidade, peças que vão à lava-louças e o dobro de garantia.",
    },
  ],
  related: [
    { label: "Air fryer de 4 ou 5 litros?", to: "/air-fryer-4-ou-5-litros" },
    { label: "Melhor air fryer custo-benefício", to: "/melhor-air-fryer-custo-beneficio" },
    { label: "Presentes de Natal de tecnologia para casa", to: "/presentes-de-natal-tecnologia-para-casa" },
  ],
};

function Page() {
  return <MoneyPage {...PROPS} />;
}
