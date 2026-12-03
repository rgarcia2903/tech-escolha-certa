import { createFileRoute } from "@tanstack/react-router";
import { MoneyPage, type MoneyPageProps } from "@/components/site/MoneyPage";

// Fichas: manual do WAP Robot W90 e ficha técnica Britânia do Philco PAS26P (conferidas em 02/12/2026).
// Tetos editoriais; não exibir preço de loja (política da Amazon).
const PAGE_TITLE = "Philco PAS26P ou WAP W90: qual robô aspirador comprar em 2026?";
const PAGE_DESCRIPTION =
  "PAS26P ou W90? O Philco volta sozinho para a base e tem controle remoto; o WAP é mais barato, mas carrega por cabo. Veja qual vale para a sua casa e até quanto pagar.";

export const Route = createFileRoute("/philco-pas26p-ou-wap-w90")({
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
  eyebrow: "Comparativo · Robôs aspiradores",
  title: "Philco PAS26P ou WAP W90: qual comprar?",
  reviewedAt: "3 de dezembro de 2026",
  pageType: "money_comparativo_robo",
  pick: {
    productId: "philco-pas26p",
    why: "volta sozinho para a base quando a bateria acaba, tem controle remoto e reservatório de pó bem maior. O W90 só compensa se o orçamento não passa de R$ 350.",
  },
  items: [
    {
      productId: "philco-pas26p",
      role: "Vencedor: mais prático",
      highlight: "Base com retorno automático, controle remoto, 610 ml de pó",
      forWhom: "Quem quer ligar o robô e esquecer, todo dia.",
      review:
        "A grande diferença é a base. O PAS26P volta sozinho para carregar quando a bateria acaba e fica pronto para a próxima limpeza. Com o controle remoto, dá para escolher o modo ou guiar o robô até um canto sujo. O reservatório de pó (610 ml) também é bem maior, então você esvazia menos vezes.",
      pros: ["Volta sozinho para a base", "Controle remoto", "Até 110 minutos de autonomia", "Garantia de 1 ano"],
      cons: ["Vale até R$ 700, o dobro do teto do W90", "Sem app e sem mapa da casa"],
    },
    {
      productId: "wap-robot-w90",
      role: "Mais barato",
      highlight: "O robô 3 em 1 mais em conta",
      forWhom: "Apartamento pequeno, uso de vez em quando, orçamento até R$ 350.",
      review:
        "O W90 varre, aspira e passa pano, e é baixo o bastante (8 cm) para entrar embaixo da cama. O preço baixo tem custo: não tem base nem controle remoto. Quando a bateria acaba, ele para onde estiver e você precisa ligar o cabo. Para uso diário, isso cansa.",
      pros: ["Preço de entrada", "Baixo, entra embaixo de móveis"],
      cons: ["Carrega por cabo, sem base", "Sem controle remoto", "Garantia de 9 meses + 3 meses legal"],
    },
  ],
  howToChoose: [
    {
      title: "Vai usar todo dia? Fique com o PAS26P",
      text: "A base com retorno automático é o que faz o robô funcionar sem você. Sem ela, cada limpeza depende de você achar o robô e ligar o cabo.",
    },
    {
      title: "Uso de vez em quando e casa pequena? O W90 resolve",
      text: "Para tirar a poeira de um apartamento pequeno algumas vezes por semana, o W90 faz o trabalho pelo menor preço.",
    },
    {
      title: "Casa grande ou vários cômodos? Olhe um robô com mapa",
      text: "Nenhum dos dois faz mapa da casa. Se a casa é grande, veja o Xiaomi S40C na nossa comparação de robôs custo-benefício.",
    },
  ],
  faq: [
    {
      question: "Qual a diferença entre o Philco PAS26P e o WAP W90?",
      answer:
        "O PAS26P tem base de carregamento com retorno automático, controle remoto, reservatório de pó de 610 ml e até 110 minutos de autonomia. O W90 carrega por cabo, não tem controle remoto e custa bem menos.",
    },
    {
      question: "O WAP W90 volta sozinho para carregar?",
      answer: "Não. O W90 não tem base: ele carrega ligado a um cabo, segundo o manual da WAP.",
    },
    {
      question: "Qual vale mais a pena?",
      answer:
        "Para a maioria das casas, o PAS26P, até R$ 700. O W90 vale até R$ 350 para quem quer gastar o mínimo e tem casa pequena.",
    },
  ],
  related: [
    { label: "WAP W90 vale a pena?", to: "/wap-robot-w90-vale-a-pena" },
    { label: "Philco PAS26P vale a pena?", to: "/philco-pas26p-vale-a-pena" },
    { label: "Melhor robô aspirador custo-benefício", to: "/melhor-robo-aspirador-custo-beneficio" },
    { label: "Presentes de Natal de tecnologia para casa", to: "/presentes-de-natal-tecnologia-para-casa" },
  ],
};

function Page() {
  return <MoneyPage {...PROPS} />;
}
