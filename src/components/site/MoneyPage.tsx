import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgeCheck, CircleAlert, MessageCircle, ThumbsDown, ThumbsUp } from "lucide-react";
import { AuthorByline } from "@/components/site/AuthorByline";
import { FaqJsonLd } from "@/components/site/FaqJsonLd";
import { trackAffiliateClick } from "@/lib/analytics";
import { formatBRL } from "@/lib/fair-prices";
import { getHomeProduct, type HomeProduct } from "@/lib/home-products";
import { OFFERS_CHANNEL } from "@/lib/site-config";

/**
 * Modelo padrão das "páginas de dinheiro" de tecnologia para casa (robô aspirador, air fryer...):
 * 1. Resposta rápida no topo ("Nossa escolha: X, porque...") com os botões das lojas.
 * 2. Tabela comparativa (até quanto vale pagar, pontos fortes, para quem é).
 * 3. Mini-review de cada produto com prós, contras e botões Amazon / Mercado Livre lado a lado.
 * 4. Como escolher + FAQ curta (com dados estruturados).
 * 5. Aviso de links de afiliado e convite para o canal de ofertas (quando houver canal).
 *
 * Não mostra preço de loja: a tabela usa o teto editorial (targetPrice).
 */

export type MoneyPageItem = {
  productId: string;
  /** Rótulo curto da indicação, ex.: "Melhor custo-benefício". */
  role: string;
  forWhom: string;
  /** Uma frase com o principal ponto forte, para a tabela. */
  highlight: string;
  review: string;
  pros: string[];
  cons: string[];
};

export type MoneyPageProps = {
  eyebrow: string;
  title: string;
  reviewedAt: string;
  pick: { productId: string; why: string };
  items: MoneyPageItem[];
  howToChoose: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
  /** Usado no GA4 (page_type). */
  pageType: string;
  related?: { label: string; to: string }[];
};

function StoreButtons({ product, pageType, placement }: { product: HomeProduct; pageType: string; placement: string }) {
  const stores = [
    { key: "amazon" as const, url: product.links.amazon, label: "Ver na Amazon", color: "bg-[#FFD814]" },
    { key: "mercado_livre" as const, url: product.links.mercadoLivre, label: "Ver no Mercado Livre", color: "bg-[#FFE600]" },
  ].filter((s) => s.url);
  if (!stores.length) return null;
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {stores.map((s) => (
        <a
          key={s.key}
          href={s.url}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          data-store={s.key}
          onClick={() =>
            trackAffiliateClick({
              productName: product.name,
              productId: product.id,
              destination: s.key,
              href: s.url,
              pageType,
              ctaPlacement: placement,
            })
          }
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl ${s.color} px-4 py-3 text-center text-sm font-bold text-slate-900 shadow transition hover:brightness-95`}
        >
          {s.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      ))}
    </div>
  );
}

function AffiliateNotice() {
  return (
    <p className="mt-3 text-xs leading-5 text-slate-500">
      Links de afiliado: se você comprar por eles, podemos receber uma comissão, sem custo extra para você. Preço
      e estoque mudam: confira o valor final na loja.{" "}
      <Link to="/divulgacao-de-afiliados" className="underline">
        Saiba mais
      </Link>
      .
    </p>
  );
}

export function MoneyPage(props: MoneyPageProps) {
  const pick = getHomeProduct(props.pick.productId);
  const items = props.items
    .map((item) => ({ item, product: getHomeProduct(item.productId) }))
    .filter((x): x is { item: MoneyPageItem; product: HomeProduct } => Boolean(x.product));

  return (
    <main className="bg-[#F8F6F1] pb-16">
      <FaqJsonLd faq={props.faq} />

      <section className="bg-[#0F3F4A] text-white">
        <div className="container-tec py-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#BEE7EA]">{props.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl">{props.title}</h1>
          {pick && (
            <div className="mt-6 max-w-3xl rounded-2xl bg-white/10 p-5 ring-1 ring-white/20">
              <p className="flex items-start gap-2 text-base leading-7">
                <BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-[#BEE7EA]" aria-hidden />
                <span>
                  <strong>Nossa escolha: {pick.name}</strong>, porque {props.pick.why} Vale a pena até{" "}
                  <strong>{formatBRL(pick.targetPrice)}</strong>.
                </span>
              </p>
              <StoreButtons product={pick} pageType={props.pageType} placement="money_pick" />
            </div>
          )}
          <AuthorByline reviewedAt={props.reviewedAt} className="mt-6 text-slate-200" />
        </div>
      </section>

      <div className="container-tec">
        <AffiliateNotice />

        <section aria-labelledby="comparacao" className="mt-10">
          <h2 id="comparacao" className="text-2xl font-extrabold text-[#0F3F4A] sm:text-3xl">
            Comparação rápida
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-4 py-3">Produto</th>
                  <th className="px-4 py-3">Vale a pena até</th>
                  <th className="px-4 py-3">Ponto forte</th>
                  <th className="px-4 py-3">Para quem é</th>
                </tr>
              </thead>
              <tbody>
                {items.map(({ item, product }) => (
                  <tr key={product.id} className="border-t border-slate-100 align-top">
                    <td className="px-4 py-3">
                      <a href={`#${product.id}`} className="font-bold text-[#0F3F4A] underline">
                        {product.name}
                      </a>
                      <span className="block text-xs text-[#8B5A2B]">{item.role}</span>
                    </td>
                    <td className="px-4 py-3 font-semibold">{formatBRL(product.targetPrice)}</td>
                    <td className="px-4 py-3 text-slate-700">{item.highlight}</td>
                    <td className="px-4 py-3 text-slate-700">{item.forWhom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            "Vale a pena até" é a nossa recomendação, não o preço da loja. Acima disso, compare com as outras opções.
          </p>
        </section>

        {items.map(({ item, product }, i) => (
          <article
            key={product.id}
            id={product.id}
            className="mt-10 scroll-mt-24 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B5A2B]">
              {i + 1}. {item.role}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0F3F4A]">{product.name}</h2>
            <p className="mt-3 leading-7 text-slate-700">{item.review}</p>
            <p className="mt-3 text-sm text-slate-700">
              <strong>Para quem é:</strong> {item.forWhom}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-2 font-bold text-[#1F7A4D]">
                  <ThumbsUp className="h-4 w-4" aria-hidden /> Prós
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {item.pros.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="flex items-center gap-2 font-bold text-[#9B2C2C]">
                  <ThumbsDown className="h-4 w-4" aria-hidden /> Contras
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {item.cons.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
            {product.specs.length > 0 && (
              <dl className="mt-4 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                {product.specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-slate-100 py-1">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="text-right font-medium text-slate-800">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="mt-4 text-sm text-slate-700">
              Compre se estiver até <strong className="text-[#8B5A2B]">{formatBRL(product.targetPrice)}</strong>.
            </p>
            <StoreButtons product={product} pageType={props.pageType} placement="money_item" />
            {product.sources.length > 0 && (
              <p className="mt-3 text-xs text-slate-500">
                Fonte da ficha:{" "}
                {product.sources.map((s, j) => (
                  <span key={s.url}>
                    {j > 0 && ", "}
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">
                      {s.label}
                    </a>
                  </span>
                ))}
                .
              </p>
            )}
          </article>
        ))}

        {props.howToChoose.length > 0 && (
          <section aria-labelledby="como-escolher" className="mt-14">
            <h2 id="como-escolher" className="text-2xl font-extrabold text-[#0F3F4A] sm:text-3xl">
              Como escolher
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {props.howToChoose.map((h) => (
                <div key={h.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <h3 className="font-bold text-[#0F3F4A]">{h.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{h.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {props.faq.length > 0 && (
          <section aria-labelledby="faq" className="mt-14">
            <h2 id="faq" className="text-2xl font-extrabold text-[#0F3F4A] sm:text-3xl">
              Perguntas frequentes
            </h2>
            <div className="mt-4 space-y-3">
              {props.faq.map((f) => (
                <details key={f.question} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <summary className="cursor-pointer font-bold text-[#0F3F4A]">{f.question}</summary>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {OFFERS_CHANNEL && (
          <section className="mt-14 rounded-3xl bg-[#0F3F4A] p-6 text-white">
            <p className="flex items-center gap-2 text-lg font-extrabold">
              <MessageCircle className="h-5 w-5" aria-hidden /> Receba as ofertas que valem a pena
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              No nosso canal do {OFFERS_CHANNEL.app} avisamos quando um produto que recomendamos fica abaixo do preço-alvo.
              Sem spam.
            </p>
            <a
              href={OFFERS_CHANNEL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0F3F4A]"
            >
              Entrar no canal do {OFFERS_CHANNEL.app}
            </a>
          </section>
        )}

        <section className="mt-14 rounded-2xl bg-white p-5 text-sm leading-6 text-slate-700 ring-1 ring-slate-200">
          <p className="flex items-start gap-2">
            <CircleAlert className="mt-1 h-4 w-4 shrink-0 text-[#8B5A2B]" aria-hidden />
            <span>
              <strong>Transparência:</strong> esta é uma análise documental, feita com fichas e manuais oficiais; não
              fizemos teste de laboratório. Os links para Amazon e Mercado Livre são de afiliado. A recomendação não muda
              por causa da comissão: se um produto não vale o preço, dizemos.
            </span>
          </p>
        </section>

        {props.related && props.related.length > 0 && (
          <nav aria-label="Leia também" className="mt-10 flex flex-wrap gap-3">
            {props.related.map((r) => (
              <Link key={r.to} to={r.to} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0F3F4A] ring-1 ring-slate-200">
                {r.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}
