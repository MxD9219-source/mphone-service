import { useEffect, useRef, useState, type ReactNode } from "react";
import logo from "@/assets/mphone_logo.png.asset.json";
import mark from "@/assets/mphone_logo_mark.png.asset.json";
import { cn } from "@/lib/utils";

export const LOGO_URL = logo.url;
export const MARK_URL = mark.url;

export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, visible] as const;
}

export function Reveal({ children, className, from, delay = 0 }: { children: ReactNode; className?: string; from?: "left" | "right"; delay?: number }) {
  const [ref, visible] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={cn("reveal", from === "left" && "from-left", from === "right" && "from-right", visible && "is-visible", className)}>
      {children}
    </div>
  );
}

export function Counter({ to, suffix = "", duration = 1600 }: { to: number; suffix?: string; duration?: number }) {
  const [ref, visible] = useInView<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, to, duration]);
  return <span ref={ref}>{n}{suffix}</span>;
}

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100, size: 1 + ((i * 7) % 3), dur: 14 + ((i * 13) % 16), delay: -((i * 5) % 20),
}));

export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="animate-blob absolute -left-[15%] top-[5%] h-[60vh] w-[60vh] rounded-full bg-primary/25 blur-[120px]" />
      <div className="animate-blob absolute -right-[10%] top-[35%] h-[55vh] w-[55vh] rounded-full bg-violet/25 blur-[120px]" style={{ animationDelay: "-6s" }} />
      <div className="animate-blob absolute bottom-[-10%] left-[30%] h-[45vh] w-[45vh] rounded-full bg-primary/15 blur-[100px]" style={{ animationDelay: "-12s" }} />
      {PARTICLES.map((p, i) => (
        <span key={i} className="animate-particle absolute bottom-0 rounded-full bg-foreground/70" style={{ left: `${p.left}%`, width: p.size, height: p.size, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }} />
      ))}
    </div>
  );
}

export function SectionTitle({ eyebrow, title, highlight, sub }: { eyebrow: string; title: string; highlight?: string; sub?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-service text-gradient">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold uppercase tracking-wider sm:text-4xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      <div className="tapered-line mx-auto mt-5 w-40" />
      {sub && <p className="mt-5 text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

export function LogoAnimated({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative", className)}>
      <img src={LOGO_URL} alt="MPHONE Service Logo" width={1330} height={650} fetchPriority={priority ? "high" : "auto"} className="relative w-full" style={{ mixBlendMode: "screen" }} />
      <div className="logo-shine absolute inset-0" style={{ maskImage: `url(${LOGO_URL})`, maskSize: "100% 100%" }} />
    </div>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.170-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.290.17-1.41-.07-.13-.27-.2-.57-.35M12.04 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.97 1-3.62-.24-.37a9.8 9.8 0 0 1-1.5-5.220c0-5.42 4.41-9.83 9.84-9.83a9.8 9.8 0 0 1 9.83 9.84c0 5.42-4.41 9.83-9.84 9.83m8.37-18.2A11.76 11.76 0 0 0 12.04.13C5.5.13.18 5.45.18 11.98c0 2.09.55 4.13 1.59 5.93L.08 24l6.25-1.64a11.84 11.84 0 0 0 5.71 1.46h.01c6.53 0 11.85-5.32 11.86-11.86 0-3.17-1.23-6.150-3.47-8.39" />
    </svg>
  );
}

export function IntroLoader() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => setHide(true), 1500);
    const b = setTimeout(() => setGone(true), 2100);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (gone) return null;
  return (
    <div aria-hidden className={cn("fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500", hide && "pointer-events-none opacity-0")}>
      <div className="animate-intro w-64 sm:w-96"><LogoAnimated priority /></div>
      <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-muted">
        <div className="h-full w-full origin-left bg-gradient-brand" style={{ animation: "intro 1.4s ease both" }} />
      </div>
    </div>
  );
}
