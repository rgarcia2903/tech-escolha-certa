import { createFileRoute } from "@tanstack/react-router";
import { MoneyPage, type MoneyPageProps } from "@/components/site/MoneyPage";

// Fichas só de fonte oficial (Mondial, Philips Walita, Britânia/Philco), conferidas em 03/12/2026.
// Tetos editoriais; não exibir preço de loja (política da Amazon).
const PAGE_TITLE = "Melhor air fryer custo-benefício em 2026: qual comprar";
const PAGE_DESCRIPTION =
  "Qual air fryer comprar em 2026? Philips Walita Série 1000 XL, Mondial AFN-40-BI ou Philco Oven PFR2200P: tamanho certo para a sua casa, até quanto pagar e onde conferir o preço.";

export const Route = createFileRoute("/melhor-air-fryer-custo-beneficio")({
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
  eyebrow: "Air fryers · Dezembro de 2026",
  title: "Melhor air fryer custo-benefício em 2026",
  reviewedAt: "3 de dezembro de 2026",
  pageType: "money_air_fryer",
  pick: {
    productId: "walita-na130",
    why: "6,2 litros (serve de 1 a 6 pessoas), peças que vão à lava-louças e 2 anos de garantia, o dobro das outras desta lista. Custa um pouco mais que a Mondial e dura mais tranquilo.",
  },
  items: [
    {
      productId: "walita-na130",
      role: "Melhor custo-benefício",
      highlight: "6,2 litros, lava-louças e 2 anos de garantia",
      forWhom: "Família ou casal que cozinha todo dia.",
      review:
        "A Série 1000 XL é simples: temperatura de 80 a 200 °C e timer de 60 minutos, sem tela. Cabe até 1,2 kg de alimento, o bastante para uma família. O diferencial é a garantia de 2 anos e as peças que vão à lava-louças, o que facilita a vida no dia a dia.",
      pros: ["6,2 litros (até 1,2 kg)", "Peças removíveis vão à lava-louças", "2 anos de garantia"],
      cons: ["Sem painel digital nem funções prontas", "Ocupa mais bancada que uma de 4 litros"],
    },
    {
      productId: "mondial-afn-40-bi",
      role: "Mais barata que vale a pena",
      highlight: "4 litros com cesto quadrado",
      forWhom: "Quem mora sozinho ou casal, orçamento apertado.",
      review:
        "A AFN-40-BI é a air fryer de entrada que resolve: 4 litros, cesto quadrado (aproveita melhor o espaço), até 200 °C, timer de 60 minutos com aviso sonoro e desligamento automático. Para mais de 3 ou 4 pessoas, fica pequena.",
      pros: ["Preço baixo", "Cesto quadrado", "Desliga sozinha no fim do timer"],
      cons: ["4 litros é pouco para família", "Garantia de 1 ano"],
    },
    {
      productId: "philco-pfr2200p",
      role: "Para família grande",
      highlight: "Forno de 12 litros, painel digital com 9 funções",
      forWhom: "Família grande ou quem quer usar no lugar do forno do fogão.",
      review:
        "O PFR2200P é uma air fryer em formato de forno: 12 litros, duas assadeiras e um cesto de 3,5 litros. Tem painel digital com 9 funções, timer de 90 minutos e até função de desidratar. Atenção à tomada: a versão 127 V pede tomada de 16 A.",
      pros: ["12 litros e duas assadeiras", "Painel digital com 9 funções", "Função desidratar"],
      cons: ["Ocupa bastante espaço", "127 V precisa de tomada de 16 A", "Garantia de 1 ano"],
    },
  ],
  howToChoose: [
    {
      title: "Tamanho: escolha pelo número de pessoas",
      text: "Até 2 pessoas, 4 litros dão conta. Para família, 6 litros ou mais. Forno de 12 litros é para quem cozinha para muita gente ou quer substituir o forno.",
    },
    {
      title: "Cesto quadrado aproveita melhor o espaço",
      text: "No cesto quadrado os alimentos ficam espalhados em uma camada só, e assam por igual. No redondo, sobra canto.",
    },
    {
      title: "Garantia conta muito em air fryer",
      text: "Aparelho que esquenta e liga todo dia pode dar defeito. Dois anos de garantia valem algumas dezenas de reais a mais.",
    },
    {
      title: "Confira a voltagem e a tomada",
      text: "A maioria dos modelos tem versões de 127 V e 220 V com anúncios separados. Modelos potentes podem pedir tomada de 16 A ou mais.",
    },
  ],
  faq: [
    {
      question: "Qual a melhor air fryer custo-benefício em 2026?",
      answer:
        "Para a maioria das casas, a Philips Walita Série 1000 XL (NA130): 6,2 litros, peças na lava-louças e 2 anos de garantia. Vale a pena até R$ 380.",
    },
    {
      question: "Qual a air fryer mais barata que vale a pena?",
      answer: "A Mondial AFN-40-BI, de 4 litros, para até 2 ou 3 pessoas. Vale a pena até R$ 280.",
    },
    {
      question: "Air fryer de 4 ou de 6 litros?",
      answer: "4 litros para 1 ou 2 pessoas; 6 litros ou mais para família. Na dúvida, a maior é mais segura.",
    },
    {
      question: "Air fryer forno vale a pena?",
      answer:
        "Vale para família grande ou para quem quer usar no lugar do forno do fogão: o Philco PFR2200P tem 12 litros e duas assadeiras. Ocupa bem mais espaço que as de gaveta.",
    },
  ],
  related: [
    { label: "Air fryer de 4 ou 5 litros?", to: "/air-fryer-4-ou-5-litros" },
    { label: "Air fryer até R$ 400", to: "/air-fryer-ate-400-reais" },
    { label: "Presentes de Natal de tecnologia para casa", to: "/presentes-de-natal-tecnologia-para-casa" },
    { label: "Melhor robô aspirador custo-benefício", to: "/melhor-robo-aspirador-custo-beneficio" },
  ],
};

function Page() {
  return <MoneyPage {...PROPS} />;
}
