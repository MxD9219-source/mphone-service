import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getSiteContent } from "@/lib/site.functions";
import { AnimatedBackground, IntroLoader } from "@/components/site/shared";
import { Configurator, Gallery, Header, Hero, Services } from "@/components/site/sections-a";
import { Contact, CookieBanner, Faq, FloatingWhatsApp, Footer, Prices, Reviews, Tracker, Why } from "@/components/site/sections-b";

export const siteQuery = queryOptions({ queryKey: ["site"], queryFn: () => getSiteContent() });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MPHONE Service – iPhone-Reparatur zum fairen Preis" },
      { name: "description", content: "iPhone-Reparatur: Display (Soft OLED & Beste Qualität), Akku, Rückseite, Einzelteile. Kostenloser Kostenvoranschlag & Handy-Reinigung." },
      { property: "og:title", content: "MPHONE Service – iPhone-Reparatur" },
      { property: "og:description", content: "Bessere Qualität. Fairer Preis. Service, der den Unterschied macht." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQuery),
  component: Index,
});

function Index() {
  const { data: c } = useSuspenseQuery(siteQuery);
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <IntroLoader />
      <AnimatedBackground />
      <Header c={c} />
      <main>
        <Hero c={c} />
        <Services />
        <Configurator c={c} />
        <Gallery c={c} />
        <Why c={c} />
        <Tracker />
        <Prices c={c} />
        <Reviews c={c} />
        <Faq c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} />
      <FloatingWhatsApp number={c.contact.whatsapp} />
      <CookieBanner />
    </div>
  );
}
