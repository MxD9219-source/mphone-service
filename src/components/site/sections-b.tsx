import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BadgeEuro, ChevronLeft, ChevronRight, Clock, FileCheck, Lock, MapPin, Pause, Phone, Play, ShieldCheck, Sparkles, Star, Zap, PackageCheck, Wrench, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/site-types";
import type { ResolvedContent } from "@/lib/site.functions";
import { Counter, MARK_URL, Reveal, SectionTitle, WhatsAppIcon } from "./shared";

const BENEFIT_ICONS = [BadgeEuro, FileCheck, Sparkles, ShieldCheck, Zap];

export function Why({ c }: { c: ResolvedContent }) {
  return (
    <section id="warum" className="px-4 py-20">
      <SectionTitle eyebrow="Dein Vorteil" title="Warum" highlight="MPHONE Service?" sub="Ehrlich gesagt: Wir wollen, dass du wiederkommst. Deshalb machen wir es besser – und günstiger." />
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {c.benefits.map((b, i) => {
          const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length] ?? Star;
          return (
            <Reveal key={b.id} delay={i * 90} from={i % 2 ? "right" : "left"}>
              <div className="glass card-lift flex h-full flex-col p-5 text-center">
                <Icon className="mx-auto h-8 w-8 text-primary" />
                <p className="mt-3 font-display text-2xl font-black text-gradient"><Counter to={b.value} suffix={b.suffix} /></p>
                <h3 className="mt-2 text-sm font-bold uppercase tracking-wider">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">* im Durchschnitt gegenüber vergleichbaren Anbietern in der Umgebung</p>
      <Reveal className="mx-auto mt-14 flex max-w-xl justify-center">
        <div className="relative flex items-center gap-4 rounded-full border border-primary/40 bg-background/60 px-6 py-4 shadow-glow-strong backdrop-blur">
          <span className="absolute inset-0 -z-10 rounded-full bg-gradient-brand opacity-20 blur-xl" />
          <ShieldCheck className="h-10 w-10 shrink-0 text-primary" />
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-widest text-gradient">Garantie inklusive</p>
            <p className="text-sm text-muted-foreground">Auf jedes verbaute Teil und jede Reparatur.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const STAGES = [
  { label: "Eingang", icon: PackageCheck, text: "Gerät angenommen & kostenlos geprüft" },
  { label: "In Reparatur", icon: Wrench, text: "Teile werden getauscht & getestet" },
  { label: "Fertig", icon: CheckCircle2, text: "Gereinigt und abholbereit" },
];

export function Tracker() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setStage((s) => (s + 1) % 3), 2200);
    return () => clearInterval(t);
  }, [playing]);
  return (
    <section className="px-4 py-20">
      <SectionTitle eyebrow="Reparatur-Status" title="Immer wissen, wo dein" highlight="iPhone steht" sub="So sieht dein Reparaturverlauf bei uns aus (Demo)." />
      <Reveal className="mx-auto max-w-3xl">
        <div className="glass p-6 sm:p-8">
          <div className="relative mb-8 h-2 rounded-full bg-muted">
            <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-brand shadow-glow transition-all duration-700" style={{ width: `${(stage / 2) * 100}%` }} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {STAGES.map((s, i) => (
              <button key={s.label} onClick={() => { setPlaying(false); setStage(i); }} className="flex flex-col items-center text-center">
                <span className={cn("flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-500", i <= stage ? "border-transparent bg-gradient-brand shadow-glow-strong" : "border-border bg-muted")}>
                  <s.icon className="h-6 w-6" />
                </span>
                <span className={cn("mt-3 text-sm font-bold uppercase tracking-wider", i <= stage ? "text-foreground" : "text-muted-foreground")}>{s.label}</span>
                <span className="mt-1 hidden text-xs text-muted-foreground sm:block">{s.text}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <button onClick={() => setPlaying(!playing)} className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} {playing ? "Animation anhalten" : "Animation abspielen"}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const fmt = (n: number | null | undefined) => (n == null ? "–" : `ab ${n} €`);

export function Prices({ c }: { c: ResolvedContent }) {
  const repairs = c.repairs.filter((r) => r.visible);
  const models = c.models.filter((m) => m.visible).slice().reverse();
  const [q, setQ] = useState("");
  const shown = models.filter((m) => m.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="preise" className="px-4 py-20">
      <SectionTitle eyebrow="Preisübersicht" title="Faire" highlight="ab-Preise" sub="Endpreis nach kostenlosem Kostenvoranschlag – ehrlich und transparent." />
      <Reveal className="mx-auto max-w-6xl">
        <div className="mb-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Modell suchen, z. B. 14 Pro" aria-label="Modell suchen" className="w-full rounded-full border border-input bg-background/50 px-5 py-2.5 text-sm outline-hidden focus:border-primary sm:w-72" />
          <p className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-xs font-semibold shadow-glow"><Sparkles className="h-4 w-4" />Kostenloser Kostenvoranschlag und Handy-Reinigung</p>
        </div>
        <div className="glass max-h-[560px] overflow-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="sticky top-0 bg-background/90 backdrop-blur">
              <tr>
                <th className="p-4 text-left font-display text-xs uppercase tracking-widest">Modell</th>
                {repairs.map((r) => <th key={r.id} className="p-4 text-right font-display text-xs uppercase tracking-widest text-gradient">{r.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {shown.map((m) => (
                <tr key={m.id} className="border-t border-border transition-colors hover:bg-accent/50">
                  <td className="p-4 font-medium">{m.name}</td>
                  {repairs.map((r) => <td key={r.id} className="p-4 text-right text-muted-foreground">{fmt(m.prices[r.id])}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}

export function Reviews({ c }: { c: ResolvedContent }) {
  const list = c.reviews;
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);
  useEffect(() => {
    if (!playing || list.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % list.length), 5000);
    return () => clearInterval(t);
  }, [playing, list.length]);
  if (!list.length) return null;
  const r = list[i % list.length];
  if (!r) return null;
  const go = (d: number) => { setPlaying(false); setI((x) => (x + d + list.length) % list.length); };
  return (
    <section id="bewertungen" className="px-4 py-20">
      <SectionTitle eyebrow="Kundenstimmen" title="Das sagen unsere" highlight="Kunden" />
      <Reveal className="mx-auto max-w-2xl">
        <div className="glass p-8 text-center shadow-glow">
          <div key={r.id} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-center gap-1">
              {Array.from({ length: 5 }, (_, k) => <Star key={k} className={cn("h-5 w-5", k < r.rating ? "fill-star text-star" : "text-muted")} />)}
            </div>
            <p className="mt-5 text-lg">„{r.text}“</p>
            <p className="mt-5 font-display text-sm font-bold tracking-widest">{r.name}</p>
            <p className="text-xs text-muted-foreground">{r.model}</p>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4">
            <button onClick={() => go(-1)} aria-label="Vorherige Bewertung" className="rounded-full border border-border p-2 hover:border-primary"><ChevronLeft className="h-4 w-4" /></button>
            <div className="flex gap-1.5">{list.map((x, k) => <span key={x.id} className={cn("h-1.5 rounded-full transition-all", k === i ? "w-6 bg-gradient-brand" : "w-1.5 bg-muted")} />)}</div>
            <button onClick={() => go(1)} aria-label="Nächste Bewertung" className="rounded-full border border-border p-2 hover:border-primary"><ChevronRight className="h-4 w-4" /></button>
            <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Automatisches Weiterblättern anhalten" : "Automatisch weiterblättern"} className="rounded-full border border-border p-2 hover:border-primary">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Faq({ c }: { c: ResolvedContent }) {
  return (
    <section id="faq" className="px-4 py-20">
      <SectionTitle eyebrow="FAQ" title="Häufige" highlight="Fragen" />
      <Reveal className="mx-auto max-w-3xl">
        <Accordion type="single" collapsible className="space-y-3">
          {c.faq.map((f) => (
            <AccordionItem key={f.id} value={f.id} className="glass border-none px-5">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}

export function Contact({ c }: { c: ResolvedContent }) {
  return (
    <section id="kontakt" className="px-4 py-20">
      <SectionTitle eyebrow="Kontakt & Standort" title="Komm" highlight="vorbei" sub="Oder schreib uns einfach – wir antworten schnell." />
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <Reveal from="left" className="space-y-4">
          <a href={waLink(c.contact.whatsapp)} target="_blank" rel="noreferrer" className="btn-brand flex items-center justify-center gap-3 rounded-2xl px-6 py-5 text-lg font-semibold"><WhatsAppIcon className="h-6 w-6" />Per WhatsApp schreiben</a>
          <div className="glass space-y-5 p-6">
            <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`} className="flex items-start gap-4"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Telefon</p><p className="font-semibold">{c.contact.phone}</p></div></a>
            <div className="flex items-start gap-4"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Adresse</p><p className="font-semibold">{c.contact.address}</p></div></div>
            <div className="flex items-start gap-4"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Öffnungszeiten</p><p className="whitespace-pre-line font-semibold">{c.contact.hours}</p></div></div>
          </div>
        </Reveal>
        <Reveal from="right">
          <div className="glass h-full min-h-80 overflow-hidden p-1.5">
            <iframe title="Standort von MPHONE Service" loading="lazy" className="h-full min-h-80 w-full rounded-[calc(var(--radius)-4px)] grayscale invert-[.9] hue-rotate-180" src={`https://maps.google.com/maps?q=${encodeURIComponent(c.contact.mapQuery || c.contact.address)}&z=15&output=embed`} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ c }: { c: ResolvedContent }) {
  return (
    <footer className="border-t border-border px-4 pb-8 pt-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <img src={MARK_URL} alt="MPHONE Service" width={64} height={64} loading="lazy" className="h-16 w-16" style={{ mixBlendMode: "screen" }} />
        <p className="font-display text-sm font-bold tracking-service">MPHONE <span className="text-gradient">SERVICE</span></p>
        <p className="max-w-md text-sm text-muted-foreground">{c.texts.aboutShort}</p>
        <div className="tapered-line w-64" />
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link to="/impressum" className="hover:text-foreground">Impressum</Link>
          <Link to="/datenschutz" className="hover:text-foreground">Datenschutz</Link>
        </div>
        <p className="text-xs text-muted-foreground/70">© {new Date().getFullYear()} MPHONE Service</p>
        <Link to="/admin" className="inline-flex items-center gap-1 text-[10px] text-muted-foreground/50 hover:text-muted-foreground"><Lock className="h-2.5 w-2.5" />Admin</Link>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp({ number }: { number: string }) {
  return (
    <a href={waLink(number)} target="_blank" rel="noreferrer" aria-label="WhatsApp schreiben" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-brand shadow-glow-strong">
      <span className="animate-pulse-ring absolute inset-0 rounded-full bg-gradient-brand" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(!localStorage.getItem("mphone_cookies")); }, []);
  if (!show) return null;
  const done = (v: string) => { localStorage.setItem("mphone_cookies", v); setShow(false); };
  return (
    <div className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-lg sm:bottom-5">
      <div className="glass bg-background/80 p-5 shadow-glow">
        <p className="text-sm">Wir verwenden nur technisch notwendige Cookies. Die eingebettete Karte lädt Inhalte von Google. Mehr in der <Link to="/datenschutz" className="text-gradient font-semibold">Datenschutzerklärung</Link>.</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => done("all")} className="btn-brand rounded-full px-5 py-2 text-sm font-semibold">Akzeptieren</button>
          <button onClick={() => done("necessary")} className="rounded-full border border-border px-5 py-2 text-sm">Nur notwendige</button>
        </div>
      </div>
    </div>
  );
}
