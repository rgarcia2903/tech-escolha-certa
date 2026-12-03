import { createFileRoute } from "@tanstack/react-router";
import { MoneyPage, type MoneyPageProps } from "@/components/site/MoneyPage";

// Fichas: ficha técnica Britânia do PAS26P e página oficial do Xiaomi S40C (conferidas em 02/12/2026).
// Tetos editoriais; sem preço de loja.
const PAGE_TITLE = "Philco PAS26P vale a pena em 2026? Veredito do robô aspirador";
const PAGE_DESCRIPTION =
  "O Philco PAS26P volta sozinho para a base, tem controle remoto e até 110 minutos de autonomia. Veja se vale a pena, até quanto pagar e quando vale subir para um robô com mapa da casa.";

export const Route = createFileRoute("/philco-pas26p-vale-a-pena")({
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
  title: "Philco PAS26P vale a pena?",
  reviewedAt: "3 de dezembro de 2026",
  pageType: "money_vale_a_pena",
  pick: {
    productId: "philco-pas26p",
    label: "Vale a pena",
    why: "para a maioria das casas, sim: volta sozinho para a base, tem controle remoto, aspira e passa pano. Só não faz mapa da casa; se a casa é grande, veja o Xiaomi S40C.",
  },
  items: [
    {
      productId: "philco-pas26p",
      role: "O que você leva",
      highlight: "Base com retorno automático, controle remoto, até 110 minutos",
      forWhom: "Apartamento ou casa de tamanho médio, uso diário.",
      review:
        "O PAS26P é o robô que limpa sem dar trabalho: quando a bateria acaba, ele volta para a base e recarrega (cerca de 5 horas). O controle remoto escolhe o modo (aleatório, cantos, espiral) ou guia o robô até um ponto sujo. O reservatório de pó tem 610 ml e o de água, 200 ml, para passar pano úmido. Filtro HEPA e sensores antiqueda e de obstáculos completam o pacote. O que falta: app e mapa da casa.",
      pros: [
        "Volta sozinho para a base",
        "Controle remoto",
        "Até 110 minutos de autonomia",
        "Reservatório de pó de 610 ml e filtro HEPA",
        "Garantia de 1 ano",
      ],
      cons: ["Sem app e sem mapa da casa", "Limpa em padrões, pode repetir áreas e esquecer cantos"],
    },
    {
      productId: "xiaomi-robot-vacuum-s40c",
      role: "Alternativa: casa grande",
      highlight: "Mapa da casa com laser, app e Alexa",
      forWhom: "Casa com muitos cômodos ou quem quer controlar pelo celular.",
      review:
        "Se a casa é grande, o S40C limpa em linhas organizadas, guarda o mapa no app e deixa escolher cômodos. Custa bem mais: vale até R$ 1.100.",
      pros: ["Navegação a laser e mapa no app", "Alexa e Google Assistente"],
      cons: ["Bem mais caro", "A Xiaomi não informa a autonomia na página oficial"],
    },
  ],
  howToChoose: [
    {
      title: "Compre o PAS26P se...",
      text: "quer um robô que funcione todo dia sem você mexer, e a casa não é muito grande.",
    },
    {
      title: "Suba para o S40C se...",
      text: "a casa tem muitos cômodos ou você quer escolher áreas e horários pelo celular.",
    },
    {
      title: "Desça para o W90 se...",
      text: "o orçamento não passa de R$ 350 e você aceita ligar o cabo depois de cada limpeza.",
    },
  ],
  faq: [
    {
      question: "O Philco PAS26P é bom?",
      answer:
        "Para a faixa de preço, sim: tem base com retorno automático, controle remoto, filtro HEPA e passa pano úmido. Não tem app nem mapa da casa.",
    },
    {
      question: "Qual a autonomia do Philco PAS26P?",
      answer: "Até 110 minutos, com recarga em cerca de 5 horas, segundo a ficha técnica da Philco.",
    },
    {
      question: "Até quanto vale pagar no PAS26P?",
      answer: "Até R$ 700. Acima disso, compare com o Xiaomi S40C, que tem mapa da casa.",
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
