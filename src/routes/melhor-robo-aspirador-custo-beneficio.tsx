import { createFileRoute } from "@tanstack/react-router";
import { MoneyPage, type MoneyPageProps } from "@/components/site/MoneyPage";

// Fichas conferidas em 02/12/2026 só em fonte oficial (manual WAP, ficha Britânia/Philco, página da
// Xiaomi Brasil). Dado que a fonte oficial não traz (ex.: autonomia do S40C) fica de fora.
// Tetos editoriais; não exibir preço de loja (política da Amazon).
const PAGE_TITLE = "Melhor robô aspirador custo-benefício em 2026: qual comprar";
const PAGE_DESCRIPTION =
  "Qual robô aspirador comprar em 2026? Philco PAS26P, WAP Robot W90 ou Xiaomi S40C: veja para quem é cada um, até quanto pagar e onde conferir o preço na Amazon e no Mercado Livre.";

export const Route = createFileRoute("/melhor-robo-aspirador-custo-beneficio")({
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
  eyebrow: "Robôs aspiradores · Dezembro de 2026",
  title: "Melhor robô aspirador custo-benefício em 2026",
  reviewedAt: "2 de dezembro de 2026",
  pageType: "money_robo_aspirador",
  pick: {
    productId: "philco-pas26p",
    why: "tem base de carregamento (volta sozinho quando a bateria acaba), controle remoto, aspira e passa pano, com autonomia de até 110 minutos. É o degrau certo entre o robô mais simples e os modelos com mapa da casa.",
  },
  items: [
    {
      productId: "philco-pas26p",
      role: "Melhor custo-benefício",
      highlight: "Volta sozinho para a base e vem com controle remoto",
      forWhom: "Quem quer o chão limpo todo dia sem ficar cuidando do robô.",
      review:
        "O PAS26P faz o básico bem feito e sem trabalho para você: liga, limpa e volta para a base quando a bateria acaba. O reservatório de pó é grande (610 ml), então você esvazia com menos frequência. Ele não faz mapa da casa: anda em padrões (aleatório, espiral, cantos), então pode passar duas vezes no mesmo lugar e esquecer um canto.",
      pros: [
        "Base de carregamento com retorno automático",
        "Controle remoto, inclusive para guiar a limpeza",
        "Reservatório de pó de 610 ml e filtro HEPA",
        "Garantia de 1 ano",
      ],
      cons: ["Não tem app nem mapa da casa", "Limpeza em padrões, não em linha reta cômodo por cômodo"],
    },
    {
      productId: "wap-robot-w90",
      role: "Mais barato que vale a pena",
      highlight: "O jeito mais barato de ter um robô que varre, aspira e passa pano",
      forWhom: "Quem mora em apartamento pequeno e quer gastar o mínimo.",
      review:
        "O W90 é a forma mais barata de manter o pó sob controle entre uma faxina e outra. O preço baixo tem um custo claro: ele não tem base, então não volta sozinho para carregar. Quando a bateria acaba, você precisa achar o robô e ligar o cabo.",
      pros: ["Preço de entrada", "Varre, aspira e passa pano", "Baixo (8 cm): entra embaixo de cama e sofá"],
      cons: [
        "Carrega por cabo: não tem base nem retorno automático",
        "Sem controle remoto e sem app",
        "Garantia de 9 meses + 3 meses legal",
      ],
    },
    {
      productId: "xiaomi-robot-vacuum-s40c",
      role: "Melhor com mapa da casa",
      highlight: "Navegação a laser, mapa no app e Alexa",
      forWhom: "Casa maior ou com vários cômodos, e quem quer controlar pelo celular.",
      review:
        "O S40C é outro tipo de robô: ele usa laser para mapear a casa, limpa em linhas organizadas e deixa você escolher cômodos e áreas proibidas pelo app Xiaomi Home. Também funciona com Alexa e Google Assistente. Vale a diferença de preço se a casa tem vários cômodos; para um apartamento pequeno, o PAS26P resolve.",
      pros: [
        "Mapa da casa com navegação a laser",
        "App com cômodos e áreas proibidas",
        "Alexa e Google Assistente",
        "Sucção de até 5.000 Pa no modo turbo",
      ],
      cons: [
        "Custa bem mais que os outros dois",
        "A Xiaomi não informa a autonomia na página oficial: confira no anúncio",
      ],
    },
  ],
  howToChoose: [
    {
      title: "Base de carregamento faz mais diferença do que parece",
      text: "Robô sem base (como o W90) para onde a bateria acaba e você precisa ligar no cabo. Com base, ele volta sozinho e fica pronto para a próxima limpeza. Para usar todo dia, a base vale o preço a mais.",
    },
    {
      title: "Mapa da casa só compensa em casa maior",
      text: "Robôs com laser (como o S40C) limpam em linhas e não esquecem cômodos. Em apartamento pequeno, os robôs que andam em padrões dão conta e custam bem menos.",
    },
    {
      title: "Passar pano não substitui o pano de chão",
      text: "Nos três, a função de pano é um pano úmido que tira a poeira fina. Ajuda a manter o chão limpo, mas não lava sujeira grudada.",
    },
    {
      title: "Confira a voltagem e a garantia no anúncio",
      text: "Prefira anúncios bivolt ou da voltagem da sua casa, vendidos pela loja oficial ou pela própria Amazon e Mercado Livre, com nota fiscal.",
    },
  ],
  faq: [
    {
      question: "Qual o melhor robô aspirador custo-benefício em 2026?",
      answer:
        "Para a maioria das casas, o Philco PAS26P: volta sozinho para a base, tem controle remoto, aspira e passa pano. Vale a pena até R$ 700.",
    },
    {
      question: "Robô aspirador barato vale a pena?",
      answer:
        "Vale para manter o pó sob controle entre faxinas, principalmente em apartamento pequeno. O WAP Robot W90 é a opção mais barata que indicamos, mas ele não tem base: você liga no cabo quando a bateria acaba.",
    },
    {
      question: "Robô aspirador com mapeamento é melhor?",
      answer:
        "Em casa com vários cômodos, sim: ele limpa em linhas e não esquece áreas. O Xiaomi S40C tem navegação a laser e mapa no app. Em apartamento pequeno, a diferença de preço pesa mais que o ganho.",
    },
    {
      question: "Robô aspirador funciona em tapete?",
      answer:
        "Em tapete baixo, em geral sim. Tapete felpudo e alto costuma travar robôs desse preço. O S40C sobe degraus de até 20 mm, segundo a Xiaomi.",
    },
  ],
  related: [
    { label: "Philco PAS26P vale a pena?", to: "/philco-pas26p-vale-a-pena" },
    { label: "WAP W90 vale a pena?", to: "/wap-robot-w90-vale-a-pena" },
    { label: "Philco PAS26P ou WAP W90: qual comprar", to: "/philco-pas26p-ou-wap-w90" },
    { label: "Presentes de Natal de tecnologia para casa", to: "/presentes-de-natal-tecnologia-para-casa" },
    { label: "Celulares: qual comprar", to: "/celulares" },
    { label: "Sobre o Tech Escolha Certa", to: "/sobre" },
  ],
};

function Page() {
  return <MoneyPage {...PROPS} />;
}
