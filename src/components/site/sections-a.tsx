import { useEffect, useMemo, useRef, useState, type PointerEvent as RPE } from "react";
import { Link } from "@tanstack/react-router";
import { Battery, Camera, Check, ChevronLeft, ChevronRight, Cpu, Menu, Smartphone, Sparkles, X, Layers, Wrench, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { buildWhatsAppMessage, waLink, GALLERY_CATEGORIES } from "@/lib/site-types";
import type { ResolvedContent } from "@/lib/site.functions";
import { LogoAnimated, MARK_URL, Reveal, SectionTitle, WhatsAppIcon } from "./shared";

const NAV = [
  ["Leistungen", "#leistungen"], ["Preisanfrage", "#anfrage"], ["Galerie", "#galerie"], ["FAQ", "#faq"], ["Kontakt", "#kontakt"],
] as const;

export function Header({ c }: { c: ResolvedContent }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={cn("sticky top-0 z-40 transition-all duration-500", scrolled ? "border-b border-border bg-background/75 shadow-glow backdrop-blur-2xl" : "bg-transparent")}>
      {c.banner.enabled && c.banner.text && (
        <div className="bg-gradient-brand px-4 py-2 text-center text-xs font-semibold tracking-wide sm:text-sm">
          <Sparkles className="mr-1 inline h-4 w-4" />{c.banner.text}
        </div>
      )}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="group flex items-center gap-2.5">
          <img src={MARK_URL} alt="" width={40} height={40} className="logo-glow h-10 w-10 transition-transform duration-500 group-hover:scale-110" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.18em]"><span className="text-gradient-flow">M</span>PHONE</span>
            <span className="text-gradient-flow mt-1 font-display text-[9px] font-semibold tracking-service">SERVICE</span>
          </span>
        </a>
        <nav className="hidden gap-6 md:flex">
          {NAV.map(([l, h]) => <a key={h} href={h} className="group relative text-sm text-muted-foreground transition-colors hover:text-foreground">{l}<span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-brand transition-transform duration-300 group-hover:scale-x-100" /></a>)}
        </nav>
        <button className="md:hidden" aria-label="Menü" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
          {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-accent">{l}</a>)}
        </nav>
      )}
    </header>
  );
}

export function Hero({ c }: { c: ResolvedContent }) {
  return (
    <section id="top" className="relative px-4 pb-20 pt-12 sm:pt-20">
      <div className="mx-auto max-w-4xl text-center">
        <div className="relative mx-auto w-full max-w-xl">
          <div className="animate-glow-pulse absolute inset-x-10 inset-y-6 -z-10 rounded-full blur-3xl shadow-glow-strong" />
          <LogoAnimated priority className="animate-intro" />
        </div>
        <h1 className="mx-auto mt-6 max-w-3xl text-2xl font-bold uppercase leading-tight tracking-wide sm:text-4xl">
          {c.texts.slogan.split(". ").map((part, i, arr) => (
            <span key={i} className={i === arr.length - 1 ? "text-gradient-flow" : ""}>{part}{i < arr.length - 1 ? ". " : ""}</span>
          ))}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground sm:text-lg">{c.texts.heroText}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#anfrage" className="btn-brand inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold">Preis anfragen</a>
          <a href={waLink(c.contact.whatsapp)} target="_blank" rel="noreferrer" className="glass card-lift inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold">
            <WhatsAppIcon className="h-5 w-5" /> Direkt per WhatsApp schreiben
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
          {["Kostenloser Kostenvoranschlag", "Handy-Reinigung inklusive", "Garantie auf alle Reparaturen"].map((t) => (
            <span key={t} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2"><Check className="h-4 w-4 text-primary" />{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  { icon: Smartphone, title: "Display-Austausch", text: "Gesprungen, Streifen oder Touch defekt? Wähle zwischen Soft OLED und Bester Qualität." },
  { icon: Battery, title: "Akku-/Batteriewechsel", text: "Neuer Akku, volle Laufzeit – dein iPhone hält wieder den ganzen Tag." },
  { icon: Cpu, title: "Einzelteile", text: "Kamera, Ladebuchse, Lautsprecher, Mikrofon, Tasten und mehr – präzise getauscht." },
  { icon: Layers, title: "Rückseite / Backglass", text: "Gesplitterte Rückseite? Wir tauschen das Backglass sauber und passgenau." },
  { icon: Sparkles, title: "Professionelle Reinigung", text: "Lautsprecher, Ladebuchse, Gehäuse – dein iPhone glänzt wieder wie neu." },
];

export function Services() {
  return (
    <section id="leistungen" className="px-4 py-20">
      <SectionTitle eyebrow="Leistungen" title="Was wir" highlight="reparieren" sub="Spezialisiert auf iPhones – vom Display bis zur kleinsten Taste." />
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <div className="glass card-lift group h-full p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand shadow-glow transition-transform group-hover:scale-110">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold uppercase tracking-wider">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ModelSelect({ models, value, onChange, onNext }: { models: string[]; value: string; onChange: (v: string) => void; onNext: () => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (value) return;
    const saved = localStorage.getItem("mphone_model");
    if (saved && models.includes(saved)) onChange(saved);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (m: string) => { onChange(m); localStorage.setItem("mphone_model", m); setOpen(false); };
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium">iPhone-Modell auswählen</p>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between rounded-[30px] border border-white/10 bg-white/5 px-5 py-4 text-left backdrop-blur-xl">
        <span className={value ? "font-medium" : "text-muted-foreground"}>{value || "Modell wählen"}</span>
        <ChevronRight className={cn("h-5 w-5 text-muted-foreground transition-transform", open && "rotate-90")} />
      </button>
      {open && (
        <div role="listbox" aria-label="iPhone-Modell auswählen" className="ios-list animate-in fade-in zoom-in-95 overflow-hidden rounded-[30px] border border-white/10 bg-[rgba(30,30,36,0.72)] shadow-2xl backdrop-blur-2xl duration-200">
          <p className="border-b border-white/10 px-5 py-3 text-center text-[13px] font-semibold text-white/60">iPhone-Modell auswählen</p>
          <div className="max-h-[22rem] overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent] [-webkit-overflow-scrolling:touch]">
            {models.map((m) => (
              <button key={m} role="option" aria-selected={value === m} type="button" onClick={() => pick(m)} className="flex w-full items-center gap-3 border-b border-white/[0.08] py-3.5 pl-4 pr-5 text-left text-[17px] text-white last:border-0 active:bg-white/10">
                <span className="w-5 shrink-0">{value === m && <Check className="h-5 w-5 text-white" strokeWidth={2.5} />}</span>
                {m}
              </button>
            ))}
          </div>
        </div>
      )}
      <button type="button" disabled={!value} onClick={onNext} className="btn-brand w-full rounded-full px-6 py-3.5 font-semibold disabled:opacity-50">Weiter</button>
    </div>
  );
}

const REPAIR_TYPES = [
  { id: "Display", icon: Smartphone }, { id: "Akku", icon: Battery }, { id: "Rückseite", icon: Layers }, { id: "Einzelteil", icon: Camera }, { id: "Sonstiges", icon: Wrench },
];

export function Configurator({ c }: { c: ResolvedContent }) {
  const models = c.models.filter((m) => m.visible);
  const [step, setStep] = useState(0);
  const [model, setModel] = useState("");
  const [repair, setRepair] = useState("");
  const [quality, setQuality] = useState("");
  const [desc, setDesc] = useState("");
  const steps = ["Modell", "Reparatur", ...(repair === "Display" ? ["Qualität"] : []), "Details"];
  const current = steps[step];
  const pct = ((step + 1) / steps.length) * 100;
  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const link = waLink(c.contact.whatsapp, buildWhatsAppMessage({ model, repair, ...(repair === "Display" && quality ? { quality } : {}), description: desc }));

  return (
    <section id="anfrage" className="px-4 py-20">
      <SectionTitle eyebrow="Preisanfrage" title="In 3 Schritten zum" highlight="Angebot" sub="Wähle dein iPhone und die Reparatur – wir melden uns per WhatsApp mit deinem Preis." />
      <Reveal className="mx-auto max-w-3xl">
        <div className="glass p-5 shadow-glow sm:p-8">
          <div className="mb-2 flex justify-between text-xs uppercase tracking-widest text-muted-foreground">
            <span>Schritt {step + 1} von {steps.length}</span><span>{current}</span>
          </div>
          <div className="mb-8 h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-gradient-brand shadow-glow transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <div key={current} className="animate-in fade-in slide-in-from-right-4 duration-500">
            {current === "Modell" && (
              <ModelSelect models={[...models].reverse().map((m) => m.name)} value={model} onChange={setModel} onNext={next} />
            )}
            {current === "Reparatur" && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {REPAIR_TYPES.map((r) => (
                  <button key={r.id} onClick={() => { setRepair(r.id); if (r.id !== "Display") setQuality(""); setStep(step + 1); }} className={cn("flex flex-col items-center gap-2 rounded-xl border border-border p-4 transition-all hover:border-primary hover:bg-accent", repair === r.id && "border-primary bg-accent shadow-glow")}>
                    <r.icon className="h-6 w-6 text-primary" /><span className="text-sm font-medium">{r.id}</span>
                  </button>
                ))}
              </div>
            )}
            {current === "Qualität" && (
              <div className="grid gap-3 sm:grid-cols-2">
                {[{ id: "Soft OLED", t: "Sehr gute Farben & Kontrast zum kleinen Preis." }, { id: "Beste Qualität", t: "Am nächsten am Original: Helligkeit, Farbtreue, Touch." }].map((q) => (
                  <button key={q.id} onClick={() => { setQuality(q.id); next(); }} className={cn("rounded-xl border border-border p-5 text-left transition-all hover:border-primary hover:bg-accent", quality === q.id && "border-primary bg-accent shadow-glow")}>
                    <p className="font-display font-bold tracking-wider">{q.id}</p><p className="mt-1 text-sm text-muted-foreground">{q.t}</p>
                  </button>
                ))}
              </div>
            )}
            {current === "Details" && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 text-sm">
                  {[model, repair, repair === "Display" ? quality : ""].filter(Boolean).map((x) => <span key={x} className="rounded-full bg-accent px-3 py-1">{x}</span>)}
                </div>
                <label className="block text-sm font-medium" htmlFor="desc">Kurze Problembeschreibung (optional)</label>
                <textarea id="desc" value={desc} onChange={(e) => setDesc(e.target.value)} rows={4} maxLength={500} placeholder="z. B. Display nach Sturz gesprungen, Touch reagiert unten nicht mehr" className="w-full rounded-xl border border-input bg-background/50 p-3 text-sm outline-hidden focus:border-primary" />
                <a href={link} target="_blank" rel="noreferrer" className={cn("btn-brand flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold", (!model || !repair) && "pointer-events-none opacity-50")}>
                  <Send className="h-5 w-5" /> Anfrage per WhatsApp senden
                </a>
                <p className="text-center text-xs text-muted-foreground">Kostenloser Kostenvoranschlag · Handy-Reinigung verfügbar</p>
              </div>
            )}
          </div>
          {step > 0 && <button onClick={back} className="mt-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ChevronLeft className="h-4 w-4" />Zurück</button>}
        </div>
      </Reveal>
    </section>
  );
}

function BeforeAfter({ before, after, title }: { before: string; after: string; title: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const move = (e: RPE) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !drag.current) return;
    setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <div ref={ref} className="relative aspect-[4/3] cursor-ew-resize touch-none select-none overflow-hidden rounded-xl"
      onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={move} onPointerUp={() => { drag.current = false; }}>
      <img src={after} alt={`${title} – nachher`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <img src={before} alt={`${title} – vorher`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} draggable={false} />
      <span className="absolute left-3 top-3 rounded-full bg-background/70 px-3 py-1 text-xs font-semibold backdrop-blur">Vorher</span>
      <span className="absolute right-3 top-3 rounded-full bg-background/70 px-3 py-1 text-xs font-semibold backdrop-blur">Nachher</span>
      <div className="absolute inset-y-0 w-1 -translate-x-1/2 bg-gradient-brand shadow-glow-strong" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-brand shadow-glow-strong">
          <ChevronLeft className="h-4 w-4" /><ChevronRight className="h-4 w-4" />
        </div>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={`Vorher/Nachher-Regler ${title}`} className="sr-only" />
    </div>
  );
}

export function Gallery({ c }: { c: ResolvedContent }) {
  const [filter, setFilter] = useState("Alle");
  const cats = useMemo(() => ["Alle", ...GALLERY_CATEGORIES.filter((k) => c.gallery.some((g) => g.category === k))], [c.gallery]);
  const items = c.gallery.filter((g) => filter === "Alle" || g.category === filter);
  return (
    <section id="galerie" className="px-4 py-20">
      <SectionTitle eyebrow="Vorher / Nachher" title="Ergebnisse, die man" highlight="sieht" sub="Zieh den Regler, um den Unterschied zu sehen." />
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {cats.map((k) => (
          <button key={k} onClick={() => setFilter(k)} className={cn("rounded-full px-5 py-2 text-sm transition-all", filter === k ? "btn-brand" : "glass hover:text-foreground text-muted-foreground")}>{k}</button>
        ))}
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <Reveal key={g.id}>
            <div className="glass card-lift p-3">
              <BeforeAfter before={g.beforeUrl ?? g.before} after={g.afterUrl ?? g.after} title={g.title} />
              <div className="flex items-center justify-between px-2 pb-1 pt-3">
                <p className="text-sm font-semibold">{g.title}</p>
                <span className="text-xs text-gradient font-semibold uppercase tracking-widest">{g.category}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
