import displayBefore from "@/assets/gallery/display_before.webp.asset.json";
import displayAfter from "@/assets/gallery/display_after.webp.asset.json";
import backBefore from "@/assets/gallery/back_before.webp.asset.json";
import backAfter from "@/assets/gallery/back_after.webp.asset.json";
import batteryBefore from "@/assets/gallery/battery_before.webp.asset.json";
import batteryAfter from "@/assets/gallery/battery_after.webp.asset.json";

export type Repair = { id: string; name: string; visible: boolean };
export type Model = { id: string; name: string; visible: boolean; prices: Record<string, number | null> };
export type GalleryItem = { id: string; title: string; category: string; before: string; after: string; beforeUrl?: string; afterUrl?: string };
export type Review = { id: string; name: string; rating: number; text: string; model: string };
export type Faq = { id: string; q: string; a: string };
export type Benefit = { id: string; title: string; text: string; value: number; suffix: string };

export type SiteContent = {
  texts: { slogan: string; heroText: string; aboutShort: string };
  contact: { whatsapp: string; phone: string; address: string; mapQuery: string; hours: string };
  banner: { enabled: boolean; text: string };
  benefits: Benefit[];
  faq: Faq[];
  reviews: Review[];
  repairs: Repair[];
  models: Model[];
  gallery: GalleryItem[];
};

export const GALLERY_CATEGORIES = ["Display", "Rückseite", "Akku", "Einzelteil"];

const MODEL_NAMES = [
  "iPhone 8", "iPhone 8 Plus", "iPhone X", "iPhone XR", "iPhone XS", "iPhone XS Max",
  "iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max", "iPhone SE (2020)",
  "iPhone 12 mini", "iPhone 12", "iPhone 12 Pro", "iPhone 12 Pro Max",
  "iPhone 13 mini", "iPhone 13", "iPhone 13 Pro", "iPhone 13 Pro Max", "iPhone SE (2022)",
  "iPhone 14", "iPhone 14 Plus", "iPhone 14 Pro", "iPhone 14 Pro Max",
  "iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max",
  "iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max", "iPhone 16e",
  "iPhone 17", "iPhone Air", "iPhone 17 Pro", "iPhone 17 Pro Max",
];

const REPAIRS: Repair[] = [
  { id: "display_soft", name: "Display Soft OLED", visible: true },
  { id: "display_best", name: "Display Beste Qualität", visible: true },
  { id: "battery", name: "Akku", visible: true },
  { id: "back", name: "Rückseite", visible: true },
  { id: "parts", name: "Einzelteile", visible: true },
];

function placeholderPrices(i: number): Record<string, number> {
  const s = Math.round(i * 4.5);
  return { display_soft: 59 + s, display_best: 89 + s * 2, battery: 39 + Math.round(i * 1.5), back: 49 + s, parts: 29 + Math.round(i) };
}

export const DEFAULT_CONTENT: SiteContent = {
  texts: {
    slogan: "Bessere Qualität. Fairer Preis. Service, der den Unterschied macht.",
    heroText: "iPhone kaputt? Wir reparieren schnell, ehrlich und günstiger als die Konkurrenz – mit kostenlosem Kostenvoranschlag und Handy-Reinigung bei jeder Reparatur.",
    aboutShort: "Dein Spezialist für iPhone-Reparaturen. Faire Preise, beste Teile, persönlicher Service.",
  },
  contact: {
    whatsapp: "491701234567",
    phone: "+49 170 1234567",
    address: "Musterstraße 12, 10115 Berlin",
    mapQuery: "Musterstraße 12, 10115 Berlin",
    hours: "Mo–Fr: 10:00–19:00\nSa: 10:00–16:00\nSo: geschlossen",
  },
  banner: { enabled: true, text: "Diese Woche −10 % auf jeden Akkuwechsel" },
  benefits: [
    { id: "b1", title: "Faire Preise", text: "Spürbar unter dem Preis der Konkurrenz – ohne Abstriche bei der Qualität.", value: 30, suffix: "% günstiger*" },
    { id: "b2", title: "Kostenloser Kostenvoranschlag", text: "Du weißt vorher genau, was es kostet. Keine versteckten Gebühren.", value: 0, suffix: " € Diagnose" },
    { id: "b3", title: "Handy-Reinigung inklusive", text: "Dein iPhone bekommt auf Wunsch eine gründliche Reinigung dazu.", value: 100, suffix: " % sauber" },
    { id: "b4", title: "Beste Qualität", text: "Soft OLED oder Premium-Teile – du entscheidest, wir bauen sauber ein.", value: 12, suffix: " Monate Garantie" },
    { id: "b5", title: "Schnell & persönlich", text: "Die meisten Reparaturen sind in unter einer Stunde fertig.", value: 60, suffix: " Min." },
  ],
  faq: [
    { id: "f1", q: "Wie lange dauert eine Reparatur?", a: "Display- und Akkutausch dauern meist 30–60 Minuten. Rückseiten und Einzelteile können je nach Modell etwas länger dauern – wir sagen dir vorher Bescheid." },
    { id: "f2", q: "Bekomme ich Garantie?", a: "Ja. Auf alle verbauten Teile und die Reparatur bekommst du Garantie. Die genaue Dauer steht auf deinem Reparaturbeleg." },
    { id: "f3", q: "Was passiert mit meinen Daten?", a: "Deine Daten bleiben auf deinem iPhone. Wir greifen nicht auf deine Inhalte zu und benötigen für die meisten Reparaturen nicht einmal deinen Code." },
    { id: "f4", q: "Was ist der Unterschied zwischen Soft OLED und Beste Qualität?", a: "Soft OLED ist ein flexibles OLED-Display mit sehr guten Farben und Kontrast zum kleinen Preis. „Beste Qualität“ kommt dem Originaldisplay in Helligkeit, Farbtreue und Touch-Gefühl am nächsten." },
    { id: "f5", q: "Ist der Kostenvoranschlag wirklich kostenlos?", a: "Ja, immer. Du entscheidest danach ganz in Ruhe, ob wir reparieren sollen." },
  ],
  reviews: [
    { id: "r1", name: "Laura K.", rating: 5, model: "iPhone 13", text: "Display in 40 Minuten getauscht, deutlich günstiger als woanders und super freundlich. Gerne wieder!" },
    { id: "r2", name: "Mehmet A.", rating: 5, model: "iPhone 12 Pro", text: "Ehrliche Beratung – mir wurde sogar die günstigere Variante empfohlen. Handy kam blitzsauber zurück." },
    { id: "r3", name: "Sophie R.", rating: 5, model: "iPhone 14", text: "Rückseite war komplett gesplittert, jetzt sieht es aus wie neu. Top Service!" },
    { id: "r4", name: "Jonas W.", rating: 4, model: "iPhone 11", text: "Akkuwechsel schnell erledigt, Akku hält wieder den ganzen Tag. Faire Preise." },
  ],
  repairs: REPAIRS,
  models: MODEL_NAMES.map((name, i) => ({ id: `m${i + 1}`, name, visible: true, prices: placeholderPrices(i) })),
  gallery: [
    { id: "g1", title: "iPhone 13 – Display-Austausch", category: "Display", before: displayBefore.url, after: displayAfter.url },
    { id: "g2", title: "iPhone 14 – Neue Rückseite", category: "Rückseite", before: backBefore.url, after: backAfter.url },
    { id: "g3", title: "iPhone 11 – Akkuwechsel", category: "Akku", before: batteryBefore.url, after: batteryAfter.url },
  ],
};


export function mergeContent(raw: unknown): SiteContent {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<SiteContent> & {
    phone?: string;
    address?: string;
    opening_hours?: Record<string, string>;
  };

  const legacyAddress = r.address || DEFAULT_CONTENT.contact.address;
  const legacyPhone = r.phone || DEFAULT_CONTENT.contact.phone;

  const dayNames: Record<string, string> = {
    monday: "Montag",
    tuesday: "Dienstag",
    wednesday: "Mittwoch",
    thursday: "Donnerstag",
    friday: "Freitag",
    saturday: "Samstag",
    sunday: "Sonntag",
  };

  const legacyHours = r.opening_hours
    ? Object.entries(r.opening_hours)
        .map(([day, hours]) => `${dayNames[day] || day}: ${hours}`)
        .join("\n")
    : DEFAULT_CONTENT.contact.hours;

  return {
    texts: { ...DEFAULT_CONTENT.texts, ...r.texts },
    contact: {
      ...DEFAULT_CONTENT.contact,
      ...r.contact,
      phone: r.contact?.phone || legacyPhone,
      address: r.contact?.address || legacyAddress,
      mapQuery: r.contact?.mapQuery || legacyAddress,
      hours: r.contact?.hours || legacyHours,
    },
    banner: { ...DEFAULT_CONTENT.banner, ...r.banner },
    benefits: r.benefits ?? DEFAULT_CONTENT.benefits,
    faq: r.faq ?? DEFAULT_CONTENT.faq,
    reviews: r.reviews ?? DEFAULT_CONTENT.reviews,
    repairs: r.repairs ?? DEFAULT_CONTENT.repairs,
    models: r.models ?? DEFAULT_CONTENT.models,
    gallery: r.gallery ?? DEFAULT_CONTENT.gallery,
  };
}


export function waLink(number: string, text?: string) {
  const n = number.replace(/[^\d]/g, "");
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function buildWhatsAppMessage(i: { model: string; repair: string; quality?: string; description?: string }) {
  const lines = ["Hallo MPHONE Service, ich hätte gerne einen Kostenvoranschlag:", `• Modell: ${i.model}`, `• Reparatur: ${i.repair}`];
  if (i.quality) lines.push(`• Qualität: ${i.quality}`);
  if (i.description?.trim()) lines.push(`• Beschreibung: ${i.description.trim()}`);
  return lines.join("\n");
}
