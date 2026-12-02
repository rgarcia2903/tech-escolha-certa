import { createFileRoute, Link } from "@tanstack/react-router";
import { InfoLayout } from "@/components/site/InfoLayout";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      {
        title: "Sobre o Tech Escolha Certa",
      },
      {
        name: "description",
        content:
          "O Tech Escolha Certa ajuda você a decidir o que comprar em tecnologia para casa: celulares, robôs aspiradores e eletroportáteis, com até quanto vale pagar em cada um.",
      },
      {
        property: "og:title",
        content: "Sobre — Tech Escolha Certa",
      },
      {
        property: "og:description",
        content:
          "Entenda como produzimos nossas análises, recomendações e comparativos de tecnologia.",
      },
    ],
  }),
  component: () => (
    <InfoLayout
      eyebrow="Sobre"
      title="Tecnologia para casa, sem compra errada"
      intro="O Tech Escolha Certa ajuda você a decidir o que comprar em tecnologia para o dia a dia: celulares, robôs aspiradores e eletroportáteis como air fryer, aspirador vertical e purificador de ar."
    >
      <p>
        <strong>Como trabalhamos.</strong> Comparamos fichas técnicas oficiais, manuais e informações
        dos fabricantes, e dizemos com clareza para quem cada produto serve, quais são os pontos fracos
        e até quanto vale pagar por ele. Não inventamos testes que não fizemos; quando uma informação
        não é confirmada em fonte confiável, ela fica de fora.
      </p>

      <p>
        O projeto é editado por{" "}
        <Link to="/autor/ricardo-garcia" className="font-semibold text-cta hover:underline">
          Ricardo Garcia
        </Link>
        , responsável pela pesquisa, conferência das fontes, organização das comparações e
        publicação dos conteúdos.
      </p>

      <p>
        <strong>Como o site se mantém.</strong> Alguns links levam à Amazon e ao Mercado Livre como
        afiliados: se você comprar por eles, podemos receber uma comissão, sem custo extra para você.
        Isso não muda a recomendação: se um produto não vale o preço, dizemos. Não somos uma loja; preço,
        entrega, garantia e atendimento são da loja parceira.
      </p>

      <p>
        <strong>Preço.</strong> Não mostramos o preço das lojas, porque ele muda a toda hora. Mostramos o
        preço-alvo, o valor até o qual a compra compensa, e o link para você conferir o preço do dia.
      </p>

      <p>
        Para entender melhor como funcionam os links afiliados, acesse nossa{" "}
        <Link to="/divulgacao-de-afiliados" className="font-semibold text-cta hover:underline">
          Divulgação de Afiliados
        </Link>
        .
      </p>

      <p>
        Para sugerir um produto, comparativo ou guia, fale com a gente pela página de{" "}
        <Link to="/contato" className="font-semibold text-cta hover:underline">
          contato
        </Link>
        .
      </p>
    </InfoLayout>
  ),
});
