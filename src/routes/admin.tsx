
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Delete, Lock } from "lucide-react";
import {
  adminLogin,
  adminLogout,
  adminStatus,
  getSiteContent,
  saveSiteContent,
} from "@/lib/site.functions";
import type { SiteContent } from "@/lib/site-types";
import { AnimatedBackground, MARK_URL } from "@/components/site/shared";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin – MPHONE Service" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const status = useServerFn(adminStatus);
  const login = useServerFn(adminLogin);
  const logout = useServerFn(adminLogout);
  const load = useServerFn(getSiteContent);
  const save = useServerFn(saveSiteContent);

  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [pin, setPin] = useState("");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    status().then((r) => setLoggedIn(r.loggedIn));
  }, []);

  useEffect(() => {
    if (loggedIn) {
      load().then(setContent).catch(() => setMessage("Inhalte konnten nicht geladen werden."));
    }
  }, [loggedIn]);

  const updateContact = (key: keyof SiteContent["contact"], value: string) => {
    setContent((old) => old ? {
      ...old,
      contact: { ...old.contact, [key]: value },
    } : old);
  };

  const updateText = (key: keyof SiteContent["texts"], value: string) => {
    setContent((old) => old ? {
      ...old,
      texts: { ...old.texts, [key]: value },
    } : old);
  };

  const submitLogin = async () => {
    const result = await login({ data: { pin } });
    setPin("");
    if (result.ok) {
      setLoggedIn(true);
      setMessage("");
    } else {
      setMessage(result.error);
    }
  };

  const saveChanges = async () => {
    if (!content) return;
    setSaving(true);
    setMessage("");
    try {
      const result = await save({ data: { content } });
      setContent(result);
      setMessage("Änderungen erfolgreich gespeichert!");
    } catch (error) {
      console.error("Admin-Speicherfehler:", error);
      setMessage(
        error instanceof Error
          ? `Fehler: ${error.message}`
          : "Speichern fehlgeschlagen. Bitte Screenshot senden."
      );
    } finally {
      setSaving(false);
    }
  };

  const field = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    multiline = false,
  ) => (
    <label className="block space-y-2">
      <span className="text-sm font-semibold">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className="w-full rounded-xl border border-white/15 bg-black/20 p-3 text-sm"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-white/15 bg-black/20 p-3 text-sm"
        />
      )}
    </label>
  );

  return (
    <div className="min-h-screen px-4 py-10">
      <AnimatedBackground />
      <div className="relative mx-auto w-full max-w-3xl">
        <div className="glass rounded-2xl p-6 shadow-glow sm:p-8">
          <div className="text-center">
            <img src={MARK_URL} alt="" className="mx-auto h-16 w-16" />
            <h1 className="mt-4 text-2xl font-bold uppercase tracking-widest text-gradient">
              MPHONE Admin
            </h1>
          </div>

          {loggedIn === null ? (
            <p className="mt-8 text-center">Lädt …</p>
          ) : !loggedIn ? (
            <div className="mx-auto mt-8 max-w-sm">
              <h2 className="mb-5 flex items-center justify-center gap-2 font-bold">
                <Lock className="h-4 w-4" /> Admin-PIN eingeben
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {["1","2","3","4","5","6","7","8","9"].map((n) => (
                  <button key={n} onClick={() => pin.length < 6 && setPin(pin + n)}
                    className="glass h-14 rounded-xl text-xl font-bold">{n}</button>
                ))}
                <button onClick={() => setPin(pin.slice(0, -1))}
                  className="glass flex h-14 items-center justify-center rounded-xl">
                  <Delete />
                </button>
                <button onClick={() => pin.length < 6 && setPin(pin + "0")}
                  className="glass h-14 rounded-xl text-xl font-bold">0</button>
                <button onClick={submitLogin} disabled={pin.length < 4}
                  className="btn-brand h-14 rounded-xl font-bold disabled:opacity-40">OK</button>
              </div>
            </div>
          ) : !content ? (
            <p className="mt-8 text-center">Inhalte werden geladen …</p>
          ) : (
            <div className="mt-8 space-y-8">
              <section className="space-y-4">
                <h2 className="border-b border-white/15 pb-2 text-lg font-bold">Kontaktdaten</h2>
                {field("Telefon", content.contact.phone, (v) => updateContact("phone", v))}
                {field("WhatsApp-Nummer (mit Ländervorwahl)", content.contact.whatsapp, (v) => updateContact("whatsapp", v))}
                {field("Adresse", content.contact.address, (v) => updateContact("address", v))}
                {field("Google-Maps-Suchadresse", content.contact.mapQuery, (v) => updateContact("mapQuery", v))}
                {field("Öffnungszeiten", content.contact.hours, (v) => updateContact("hours", v), true)}
              </section>

              <section className="space-y-4">
                <h2 className="border-b border-white/15 pb-2 text-lg font-bold">Startseite bearbeiten</h2>
                {field("Slogan", content.texts.slogan, (v) => updateText("slogan", v), true)}
                {field("Haupttext", content.texts.heroText, (v) => updateText("heroText", v), true)}
                {field("Über uns", content.texts.aboutShort, (v) => updateText("aboutShort", v), true)}
              </section>

              <section className="space-y-4">
                <h2 className="border-b border-white/15 pb-2 text-lg font-bold">Aktionsbanner</h2>
                <label className="flex items-center gap-3">
                  <input type="checkbox" checked={content.banner.enabled}
                    onChange={(e) => setContent({ ...content, banner: { ...content.banner, enabled: e.target.checked } })} />
                  Banner anzeigen
                </label>
                {field("Banner-Text", content.banner.text, (v) => setContent({
                  ...content, banner: { ...content.banner, text: v },
                }), true)}
              </section>

              <button onClick={saveChanges} disabled={saving}
                className="btn-brand w-full rounded-full py-4 font-bold disabled:opacity-50">
                {saving ? "Wird gespeichert …" : "Änderungen speichern"}
              </button>

              <button onClick={async () => {
                await logout();
                setLoggedIn(false);
                setContent(null);
              }} className="w-full rounded-full border border-white/20 py-3 font-semibold">
                Abmelden
              </button>
            </div>
          )}

          {message && <p className="mt-5 text-center text-sm">{message}</p>}
          <Link to="/" className="mt-8 block text-center text-sm text-muted-foreground">
            ← Zur Startseite
          </Link>
        </div>
      </div>
    </div>
  );
}
