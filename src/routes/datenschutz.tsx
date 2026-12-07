import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatedBackground } from "@/components/site/shared";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutzerklärung – MPHONE Service" },
      { name: "description", content: "Datenschutzerklärung von MPHONE Service." },
      { property: "og:title", content: "Datenschutzerklärung – MPHONE Service" },
      { property: "og:description", content: "Datenschutzerklärung von MPHONE Service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen px-4 py-16">
      <AnimatedBackground />
      <div className="glass mx-auto max-w-3xl space-y-4 p-8">
        <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Zurück zur Startseite</Link>
        <h1 className="text-2xl font-bold uppercase tracking-wider text-gradient">Datenschutzerklärung</h1>
        <p className="text-muted-foreground">Platzhalter – hier kommen deine rechtlichen Angaben hin (Name, Anschrift, Kontakt, ggf. USt-IdNr. bzw. Angaben zur Datenverarbeitung, Hosting, eingebettete Google-Karte und WhatsApp-Kontakt).</p>
        <p className="text-muted-foreground">Bitte lass diese Seite vor der Veröffentlichung von einer fachkundigen Stelle prüfen.</p>
      </div>
    </div>
  );
}
