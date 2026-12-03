import { createFileRoute } from "@tanstack/react-router";
import { MoneyPage, type MoneyPageProps } from "@/components/site/MoneyPage";

// Ficha: manual do WAP Robot W90 (conferido em 02/12/2026). Tetos editoriais; sem preço de loja.
const PAGE_TITLE = "WAP Robot W90 vale a pena em 2026? O que ele faz e o que não faz";
const PAGE_DESCRIPTION =
  "O WAP Robot W90 varre, aspira e passa pano pelo menor preço, mas carrega por cabo e não volta para a base. Veja para quem vale a pena, até quanto pagar e qual a alternativa.";

export const Route = createFileRoute("/wap-robot-w90-vale-a-pena")({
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
  eyebrow: "Vale a pena? · Robôs aspiradores",
  title: "WAP Robot W90 vale a pena?",
  reviewedAt: "3 de dezembro de 2026",
  pageType: "money_vale_a_pena",
  pick: {
    productId: "wap-robot-w90",
    label: "Vale, com uma condição",
    why: "vale para quem quer o robô 3 em 1 mais barato e mora em casa pequena. A condição: ele não tem base, então você liga o cabo toda vez que a bateria acabar. Para uso diário, o Philco PAS26P compensa a diferença.",
  },
  items: [
    {
      productId: "wap-robot-w90",
      role: "O que você leva",
      highlight: "Varre, aspira e passa pano; 8 cm de altura",
      forWhom: "Apartamento pequeno, uso de vez em quando, orçamento de até R$ 350.",
      review:
        "O W90 faz o trabalho básico de um robô: anda pela casa em três modos (aleatório, espiral e cantos), varre, aspira e passa pano. Ele é baixo, então limpa embaixo de cama e sofá. A bateria de 2.600 mAh recarrega em cerca de 4 horas. O que ele não faz: não tem base, não volta sozinho para carregar, não tem controle remoto nem app. A WAP também não informa a autonomia no manual.",
      pros: ["Menor preço entre os robôs 3 em 1 que indicamos", "Baixo (8 cm), entra embaixo dos móveis", "Leve (1,2 kg)"],
      cons: [
        "Carrega por cabo: sem base e sem retorno automático",
        "Sem controle remoto e sem app",
        "Autonomia não informada pela WAP",
        "Garantia de 9 meses + 3 meses legal",
      ],
    },
    {
      productId: "philco-pas26p",
      role: "Alternativa: se puder pagar mais",
      highlight: "Volta sozinho para a base e tem controle remoto",
      forWhom: "Quem quer ligar o robô todo dia sem se preocupar.",
      review:
        "Se o orçamento chega a R$ 700, o PAS26P resolve o maior problema do W90: ele volta sozinho para a base quando a bateria acaba. Tem controle remoto, reservatório de pó de 610 ml e até 110 minutos de autonomia.",
      pros: ["Base com retorno automático", "Controle remoto", "Garantia de 1 ano"],
      cons: ["Vale até R$ 700, o dobro do teto do W90"],
    },
  ],
  howToChoose: [
    {
      title: "Compre o W90 se...",
      text: "a casa é pequena, você vai usar algumas vezes por semana e não se importa de ligar o cabo depois de cada limpeza.",
    },
    {
      title: "Pule o W90 se...",
      text: "quer que o robô limpe todo dia sem você mexer nele. Nesse caso, a base de carregamento faz toda a diferença.",
    },
  ],
  faq: [
    {
      question: "O WAP Robot W90 é bom?",
      answer:
        "Para o preço, cumpre o básico: varre, aspira e passa pano. A limitação é não ter base: ele não volta sozinho para carregar.",
    },
    {
      question: "O WAP W90 volta para a base?",
      answer: "Não. Segundo o manual da WAP, ele carrega ligado a um cabo e não tem base de carregamento.",
    },
    {
      question: "Até quanto vale pagar no WAP W90?",
      answer: "Até R$ 350. Acima disso, compare com o Philco PAS26P, que tem base com retorno automático.",
    },
  ],
  related: [
    { label: "Philco PAS26P ou WAP W90: qual comprar", to: "/philco-pas26p-ou-wap-w90" },
    { label: "Melhor robô aspirador custo-benefício", to: "/melhor-robo-aspirador-custo-beneficio" },
  ],
};

function Page() {
  return <MoneyPage {...PROPS} />;
}
