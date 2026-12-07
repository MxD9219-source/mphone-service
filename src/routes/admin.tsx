import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Delete, Lock } from "lucide-react";
import { adminLogin, adminLogout, adminStatus } from "@/lib/site.functions";
import { AnimatedBackground, MARK_URL } from "@/components/site/shared";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin – MPHONE Service" },
      { name: "description", content: "Admin-Bereich von MPHONE Service." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin – MPHONE Service" },
      { property: "og:description", content: "Admin-Bereich" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const status = useServerFn(adminStatus);
  const login = useServerFn(adminLogin);
  const logout = useServerFn(adminLogout);
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [pin, setPin] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => { status().then((r) => setLoggedIn(r.loggedIn)); }, [status]);

  const submit = async () => {
    const r = await login({ data: { pin } });
    setPin("");
    if (r.ok) { setLoggedIn(true); setMsg(""); return; }
    if (r.lockedUntil) setMsg(`Zu viele Fehlversuche. Gesperrt bis ${new Date(r.lockedUntil).toLocaleTimeString("de-DE")}.`);
    else setMsg(`${r.error}${"remaining" in r && r.remaining ? ` – noch ${r.remaining} Versuche` : ""}`);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <AnimatedBackground />
      <div className="glass w-full max-w-sm p-8 text-center shadow-glow">
        <img src={MARK_URL} alt="" className="mx-auto h-16 w-16" style={{ mixBlendMode: "screen" }} />
        {loggedIn === null ? <p className="mt-6 text-muted-foreground">Lädt …</p> : loggedIn ? (
          <div className="mt-6 space-y-4">
            <h1 className="text-lg font-bold uppercase tracking-widest text-gradient">Admin</h1>
            <p className="text-sm text-muted-foreground">Du bist angemeldet. Die Bearbeitungsbereiche folgen.</p>
            <button onClick={async () => { await logout(); setLoggedIn(false); }} className="btn-brand w-full rounded-full py-3 font-semibold">Abmelden</button>
          </div>
        ) : (
          <div className="mt-6">
            <h1 className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest"><Lock className="h-4 w-4" />PIN eingeben</h1>
            <div className="my-6 flex justify-center gap-3">
              {Array.from({ length: 6 }, (_, i) => <span key={i} className={`h-3 w-3 rounded-full ${i < pin.length ? "bg-gradient-brand shadow-glow" : "bg-muted"}`} />)}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {["1","2","3","4","5","6","7","8","9"].map((d) => <button key={d} onClick={() => pin.length < 6 && setPin(pin + d)} className="glass card-lift h-14 text-xl font-semibold">{d}</button>)}
              <button onClick={() => setPin(pin.slice(0, -1))} aria-label="Löschen" className="glass flex h-14 items-center justify-center"><Delete className="h-5 w-5" /></button>
              <button onClick={() => pin.length < 6 && setPin(pin + "0")} className="glass card-lift h-14 text-xl font-semibold">0</button>
              <button onClick={submit} disabled={pin.length < 4} className="btn-brand h-14 rounded-xl font-semibold disabled:opacity-40">OK</button>
            </div>
            {msg && <p className="mt-4 text-sm text-destructive">{msg}</p>}
          </div>
        )}
        <Link to="/" className="mt-6 block text-xs text-muted-foreground hover:text-foreground">← Zur Startseite</Link>
      </div>
    </div>
  );
}
