import { createFileRoute } from "@tanstack/react-router";
import { MoneyPage, type MoneyPageProps } from "@/components/site/MoneyPage";

// Fichas só de fonte oficial (Mondial, Philips Walita, Britânia/Philco, WAP), conferidas em 02 e
// 03/12/2026. Tetos editoriais; não exibir preço de loja (política da Amazon).
const PAGE_TITLE = "Presente de Natal 2026 até R$ 500 (e até R$ 1.000): air fryer e robô aspirador";
const PAGE_DESCRIPTION =
  "Presentes de Natal de tecnologia para casa que todo mundo usa: air fryer de R$ 280 a R$ 450 e robô aspirador de R$ 350 a R$ 700. Veja qual escolher e até quanto pagar.";

export const Route = createFileRoute("/presentes-de-natal-tecnologia-para-casa")({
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
  eyebrow: "Guia de presentes · Natal 2026",
  title: "Presente de Natal até R$ 500 (e até R$ 1.000): tecnologia para casa",
  reviewedAt: "3 de dezembro de 2026",
  pageType: "money_natal_casa",
  pick: {
    productId: "walita-na130",
    why: "é o presente mais seguro: marca conhecida, 6,2 litros (serve de 1 a 6 pessoas), peças que vão à lava-louças e 2 anos de garantia.",
  },
  items: [
    {
      productId: "walita-na130",
      role: "Melhor presente até R$ 400",
      highlight: "6,2 litros, lava-louças e 2 anos de garantia",
      forWhom: "Família, casal ou quem ainda não tem air fryer.",
      review:
        "A Série 1000 XL é simples de usar (temperatura e timer, sem tela) e grande o bastante para uma família. A garantia de 2 anos é o dobro da das outras air fryers desta lista, o que conta muito em presente: se der problema, quem ganhou não fica na mão.",
      pros: ["Cabe até 1,2 kg de alimento", "Peças removíveis vão à lava-louças", "2 anos de garantia"],
      cons: ["Sem painel digital nem funções prontas", "Ocupa mais bancada que uma de 4 litros"],
    },
    {
      productId: "mondial-afn-40-bi",
      role: "Mais barata que agrada",
      highlight: "4 litros com cesto quadrado, por menos de R$ 300",
      forWhom: "Amigo secreto, quem mora sozinho ou casal.",
      review:
        "A AFN-40-BI é a air fryer básica que resolve o dia a dia: 4 litros, até 200 °C, timer de 60 minutos com aviso sonoro. O cesto quadrado aproveita melhor o espaço que os redondos. Para família grande, fica pequena.",
      pros: ["Preço baixo", "Cesto quadrado", "Desliga sozinha no fim do timer"],
      cons: ["4 litros é pouco para mais de 3 ou 4 pessoas", "Garantia de 1 ano"],
    },
    {
      productId: "philco-pfr2200p",
      role: "Para quem cozinha para muita gente",
      highlight: "Forno de 12 litros com 9 funções prontas",
      forWhom: "Família grande ou quem quer trocar o forno do fogão no dia a dia.",
      review:
        "O PFR2200P é uma air fryer em formato de forno: 12 litros, duas assadeiras e um cesto, painel digital com 9 funções e até função de desidratar. Faz mais coisa ao mesmo tempo que as de gaveta. Antes de dar de presente, confira a tomada: a versão 127 V pede tomada de 16 A.",
      pros: ["12 litros e duas assadeiras", "Painel digital com 9 funções", "Timer de 90 minutos e função desidratar"],
      cons: ["Ocupa bastante espaço", "127 V precisa de tomada de 16 A", "Garantia de 1 ano"],
    },
    {
      productId: "philco-pas26p",
      role: "Robô aspirador até R$ 700",
      highlight: "Volta sozinho para a base e vem com controle remoto",
      forWhom: "Quem já tem air fryer e quer um presente que poupa tempo de faxina.",
      review:
        "Robô aspirador é presente que a pessoa raramente compra para si e usa todo dia. O PAS26P aspira, passa pano úmido e volta sozinho para carregar. É o melhor custo-benefício da nossa comparação de robôs.",
      pros: ["Base com retorno automático", "Autonomia de até 110 minutos", "Garantia de 1 ano"],
      cons: ["Não faz mapa da casa nem tem app"],
    },
    {
      productId: "wap-robot-w90",
      role: "Robô aspirador até R$ 400",
      highlight: "Varre, aspira e passa pano pelo menor preço",
      forWhom: "Apartamento pequeno e orçamento apertado.",
      review:
        "O W90 é o jeito mais barato de dar um robô aspirador. Ele faz o básico, mas não tem base: quando a bateria acaba, a pessoa precisa ligar o cabo. Se der para chegar a R$ 700, o PAS26P é bem mais prático.",
      pros: ["Preço de entrada", "Baixo (8 cm), entra embaixo da cama"],
      cons: ["Carrega por cabo, sem base", "Sem controle remoto"],
    },
  ],
  howToChoose: [
    {
      title: "Confira a voltagem da casa de quem vai ganhar",
      text: "Muitos modelos são vendidos em versões de 127 V e de 220 V, com anúncios separados. Confira a voltagem no anúncio antes de comprar: ligar na tensão errada pode queimar o aparelho.",
    },
    {
      title: "Air fryer: escolha pelo número de pessoas",
      text: "Para 1 ou 2 pessoas, 4 litros dão conta. Para família, prefira 6 litros ou mais. Forno de 12 litros é para quem cozinha para muita gente.",
    },
    {
      title: "Quem já tem air fryer ganha mais com um robô",
      text: "Se a pessoa já tem air fryer, um robô aspirador é um presente que ela dificilmente compraria para si e que é usado todo dia.",
    },
    {
      title: "Compre cedo e guarde a nota",
      text: "Perto do Natal o prazo de entrega aumenta. Compre de vendedor oficial ou da própria loja, com nota fiscal, para facilitar troca e garantia.",
    },
  ],
  faq: [
    {
      question: "Qual o melhor presente de Natal de tecnologia até R$ 500?",
      answer:
        "Uma air fryer de marca conhecida, como a Philips Walita Série 1000 XL (vale a pena até R$ 380): serve a família toda e tem 2 anos de garantia. Se a pessoa já tem air fryer, o robô aspirador WAP W90 (até R$ 350) é uma boa alternativa.",
    },
    {
      question: "Qual presente de até R$ 1.000 para casa?",
      answer:
        "O robô aspirador Philco PAS26P (vale a pena até R$ 700): volta sozinho para a base, tem controle remoto e passa pano. Ou a air fryer forno Philco PFR2200P (até R$ 450) para quem cozinha para muita gente.",
    },
    {
      question: "Air fryer de 4 ou de 6 litros: qual dar de presente?",
      answer:
        "Para quem mora sozinho ou em casal, 4 litros bastam. Para família, 6 litros ou mais. Na dúvida, a maior é mais segura.",
    },
  ],
  related: [
    { label: "Melhor air fryer custo-benefício", to: "/melhor-air-fryer-custo-beneficio" },
    { label: "Melhor robô aspirador custo-benefício", to: "/melhor-robo-aspirador-custo-beneficio" },
    { label: "Celulares: qual comprar", to: "/celulares" },
  ],
};

function Page() {
  return <MoneyPage {...PROPS} />;
}
