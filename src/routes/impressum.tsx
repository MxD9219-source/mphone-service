
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatedBackground } from "@/components/site/shared";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum – MPHONE Service" },
      { name: "description", content: "Impressum von MPHONE Service." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen px-4 py-16">
      <AnimatedBackground />
      <div className="glass mx-auto max-w-3xl space-y-6 p-8">
        <Link
          to="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Zurück zur Startseite
        </Link>

        <h1 className="text-2xl font-bold uppercase tracking-wider text-gradient">
          Impressum
        </h1>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Angaben gemäß § 5 DDG</h2>
          <p>
            <strong>Munir Malki</strong>
            <br />
            MPHONE Service
            <br />
            Lyoner Straße 44–48
            <br />
            60528 Frankfurt am Main
            <br />
            Deutschland
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Kontakt</h2>
          <p>
            Telefon: 0163 7860292
            <br />
            E-Mail:{" "}
            <a
              href="mailto:mphoneservice@gmail.com"
              className="text-primary underline"
            >
              mphoneservice@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
