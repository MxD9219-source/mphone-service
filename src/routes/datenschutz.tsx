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
        <h2 className="pt-2 text-lg font-semibold">1. Verantwortlicher</h2>
        <p className="text-muted-foreground">Munir Malki, MPHONE Service, Lyoner Straße 44–48, 60528 Frankfurt am Main, Deutschland. Telefon: 0163 7860292, E-Mail: mphoneservice@gmail.com.</p>
        <h2 className="pt-2 text-lg font-semibold">2. Hosting und Server-Logfiles</h2>
        <p className="text-muted-foreground">Diese Website wird bei einem externen Dienstleister gehostet. Beim Aufruf werden technisch notwendige Daten (z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp) verarbeitet, um die Website sicher und stabil bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO). Diese Daten werden nur kurzzeitig gespeichert.</p>
        <h2 className="pt-2 text-lg font-semibold">3. Kontakt per WhatsApp, Telefon oder E-Mail</h2>
        <p className="text-muted-foreground">Wenn du uns kontaktierst oder eine Preisanfrage über WhatsApp sendest, verarbeiten wir deine Angaben (z. B. Name, Telefonnummer, iPhone-Modell, Problembeschreibung) zur Bearbeitung deiner Anfrage (Art. 6 Abs. 1 lit. b DSGVO). WhatsApp wird von der WhatsApp Ireland Limited betrieben; dabei können Daten auch in die USA übertragen werden. Die Preisanfrage wird erst beim Tippen auf den Button an WhatsApp übergeben.</p>
        <h2 className="pt-2 text-lg font-semibold">4. Google Maps</h2>
        <p className="text-muted-foreground">Zur Darstellung unseres Standorts binden wir Google Maps (Google Ireland Limited) ein. Beim Laden der Karte wird deine IP-Adresse an Google übertragen, ggf. auch in die USA. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO bzw. deine Einwilligung.</p>
        <h2 className="pt-2 text-lg font-semibold">5. Cookies und lokaler Speicher</h2>
        <p className="text-muted-foreground">Wir verwenden keine Tracking- oder Werbe-Cookies. Im Browser speichern wir lediglich deine Cookie-Hinweis-Auswahl und das zuletzt gewählte iPhone-Modell. Für den Admin-Bereich wird ein technisch notwendiges Sitzungs-Cookie gesetzt.</p>
        <h2 className="pt-2 text-lg font-semibold">6. Deine Rechte</h2>
        <p className="text-muted-foreground">Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO) sowie das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, z. B. beim Hessischen Beauftragten für Datenschutz und Informationsfreiheit.</p>
        <h2 className="pt-2 text-lg font-semibold">7. Stand</h2>
        <p className="text-muted-foreground">Dezember 2026</p>
              </div>
    </div>
  );
}
