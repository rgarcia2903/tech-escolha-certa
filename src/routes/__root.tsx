import { getSocialImage } from "@/lib/product-media";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import React from "react";
import ReactDOM from "react-dom";
import { trackPageView } from "@/lib/analytics";

if (import.meta.env.DEV && typeof window !== "undefined") {
  import("@axe-core/react").then((axe) => {
    axe.default(React, ReactDOM, 1000);
  });
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
      if (/(^|\\.)techescolhacerta\\.com\\.br$/.test(location.hostname)) (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "x0ds1dhbb4");
    `,
          }}
        />
        <HeadContent />

        <script async src="https://www.googletagmanager.com/gtag/js?id=G-0FBRT0FGY5"></script>

        <script
          dangerouslySetInnerHTML={{
            __html: `
        // Previews (workers.dev) e localhost não entram nas métricas.
        if (!/(^|\\.)techescolhacerta\\.com\\.br$/.test(location.hostname)) window['ga-disable-G-0FBRT0FGY5'] = true;
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-0FBRT0FGY5', { send_page_view: false });
      `,
          }}
        />
      </head>

      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  React.useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <RootDocument>
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen bg-[#F7F2EB] text-slate-900">
          <Header />
          <Outlet />
          <Footer />
        </div>
      </QueryClientProvider>
    </RootDocument>
  );
}

function NotFoundComponent() {
  return (
    <RootDocument>
      <div className="min-h-screen bg-[#F7F2EB] text-slate-900">
        <Header />

        <main className="flex min-h-[70vh] items-center justify-center px-4">
          <div className="max-w-md text-center">
            <h1 className="text-7xl font-bold text-[#0F3F4A]">404</h1>

            <h2 className="mt-4 text-xl font-semibold text-[#0F3F4A]">Página não encontrada</h2>

            <p className="mt-2 text-sm text-slate-600">
              A página que você está procurando não existe ou foi movida.
            </p>

            <div className="mt-6">
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-xl bg-[#0F3F4A] px-5 py-3 text-sm font-bold text-white transition hover:brightness-95"
              >
                Voltar para a home
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </RootDocument>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <RootDocument>
      <div className="min-h-screen bg-[#F7F2EB] text-slate-900">
        <Header />

        <main className="flex min-h-[70vh] items-center justify-center px-4">
          <div className="max-w-md text-center">
            <h1 className="text-xl font-semibold tracking-tight text-[#0F3F4A]">
              Esta página não carregou
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Algo deu errado. Você pode tentar novamente ou voltar para a home.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  router.invalidate();
                  reset();
                }}
                className="inline-flex items-center justify-center rounded-xl bg-[#0F3F4A] px-5 py-3 text-sm font-bold text-white transition hover:brightness-95"
              >
                Tentar novamente
              </button>

              <a
                href="/"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#0F3F4A] transition hover:bg-slate-50"
              >
                Ir para a home
              </a>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </RootDocument>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    const pathname = matches.at(-1)?.pathname ?? "/";
    const canonicalPath =
      pathname === "/guia/melhores-celulares-ate-2000-reais"
        ? "/melhores-celulares-ate-2000"
        : pathname === "/melhores-celulares-xiaomi-custo-beneficio"
          ? "/melhores-celulares-xiaomi"
          : pathname.replace(/\/$/, "") || "/";
    const canonicalUrl = `https://techescolhacerta.com.br${canonicalPath === "/" ? "" : canonicalPath}`;

    return {
      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },
        {
          rel: "icon",
          type: "image/png",
          href: "/favicon.png",
        },
        {
          rel: "apple-touch-icon",
          href: "/favicon.png",
        },
        {
          rel: "canonical",
          href: canonicalUrl,
        },
      ],
      meta: [
        { charSet: "utf-8" },

        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },

        {
          title: "Tech Escolha Certa | Tecnologia para casa e celulares: qual comprar",
        },

        {
          name: "description",
          content:
            "Celulares, robôs aspiradores e eletroportáteis: o que comprar, até quanto pagar e onde conferir o preço na Amazon e no Mercado Livre.",
        },

        {
          name: "robots",
          content: "index, follow",
        },

        {
          name: "author",
          content: "Tech Escolha Certa",
        },

        {
          property: "og:type",
          content: "website",
        },

        {
          property: "og:site_name",
          content: "Tech Escolha Certa",
        },

        {
          property: "og:title",
          content: "Tech Escolha Certa | Tecnologia para casa e celulares: qual comprar",
        },

        {
          property: "og:description",
          content:
            "Celulares, robôs aspiradores e eletroportáteis: o que comprar, até quanto pagar e onde conferir o preço na Amazon e no Mercado Livre.",
        },

        {
          property: "og:url",
          content: canonicalUrl,
        },

        {
          property: "og:image",
          content: getSocialImage("https://techescolhacerta.com.br/favicon.png"),
        },

        {
          name: "twitter:card",
          content: "summary_large_image",
        },

        {
          name: "twitter:title",
          content: "Tech Escolha Certa | Tecnologia para casa e celulares: qual comprar",
        },

        {
          name: "twitter:description",
          content:
            "Compare celulares antes de comprar. Reviews, rankings e recomendações confiáveis.",
        },

        {
          name: "twitter:image",
          content: getSocialImage("https://techescolhacerta.com.br/favicon.png"),
        },
      ],
    };
  },
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
