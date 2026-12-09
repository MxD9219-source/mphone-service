import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { mergeContent, type SiteContent } from "./site-types";
import { isLocked, isValidPinFormat, registerFailure } from "./pin-rules";

export type ResolvedContent = SiteContent & { gallery: (SiteContent["gallery"][number] & { beforeUrl?: string; afterUrl?: string })[] };

async function loadContent(): Promise<ResolvedContent> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { resolveImages } = await import("./admin.server");
  const { data } = await supabaseAdmin.from("site_content").select("value").eq("key", "site").maybeSingle();
  return resolveImages(mergeContent(data?.value));
}

export const getSiteContent = createServerFn({ method: "GET" }).handler(async () => loadContent());

export const adminStatus = createServerFn({ method: "GET" }).handler(async () => {
  const { checkSession } = await import("./admin.server");
  return { loggedIn: await checkSession() };
});

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ pin: z.string().max(6) }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { verifyPin, createSession } = await import("./admin.server");
    const now = new Date();
    const { data: row } = await supabaseAdmin.from("admin_auth").select("*").eq("id", 1).single();
    if (!row) return { ok: false as const, error: "Admin nicht eingerichtet" };
    if (isLocked(row.locked_until, now)) return { ok: false as const, lockedUntil: row.locked_until, error: "Gesperrt" };
    if (isValidPinFormat(data.pin) && (await verifyPin(data.pin, row.pin_hash))) {
      await supabaseAdmin.from("admin_auth").update({ failed_attempts: 0, locked_until: null }).eq("id", 1);
      await createSession();
      return { ok: true as const };
    }
    const f = registerFailure(row.failed_attempts, now);
    await supabaseAdmin.from("admin_auth").update({ failed_attempts: f.attempts, locked_until: f.lockedUntil }).eq("id", 1);
    return { ok: false as const, lockedUntil: f.lockedUntil, remaining: f.lockedUntil ? 0 : 5 - f.attempts, error: "Falscher PIN" };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const { destroySession } = await import("./admin.server");
  await destroySession();
  return { ok: true };
});

export const saveSiteContent = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ content: z.record(z.string(), z.unknown()) }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { requireAdmin } = await import("./admin.server");
    await requireAdmin();
    const content = mergeContent(data.content);
    content.gallery = content.gallery.map(({ id, title, category, before, after }) => ({ id, title, category, before, after }));
    const { error } = await supabaseAdmin.from("site_content").upsert({ key: "site", value: content as never, updated_at: new Date().toISOString() });
    if (error) throw new Error("Speichern fehlgeschlagen");
    // Delete stored images no longer used, so their old links stop working.
    const used = new Set(content.gallery.flatMap((g) => [g.before, g.after]).filter((p) => p.startsWith("storage:")).map((p) => p.slice(8)));
    const { data: files } = await supabaseAdmin.storage.from("gallery").list("", { limit: 1000 });
    const unused = (files ?? []).map((f) => f.name).filter((n) => n && !used.has(n));
    if (unused.length) await supabaseAdmin.storage.from("gallery").remove(unused);
    return loadContent();
  });

export const changePin = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ current: z.string(), next: z.string().regex(/^\d{4,6}$/) }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { requireAdmin, verifyPin, hashPin } = await import("./admin.server");
    await requireAdmin();
    const { data: row } = await supabaseAdmin.from("admin_auth").select("pin_hash").eq("id", 1).single();
    if (!row || !(await verifyPin(data.current, row.pin_hash))) return { ok: false, error: "Aktueller PIN ist falsch" };
    await supabaseAdmin.from("admin_auth").update({ pin_hash: await hashPin(data.next) }).eq("id", 1);
    return { ok: true, error: "" };
  });

export const uploadGalleryImage = createServerFn({ method: "POST" })
  .inputValidator((d) => {
    if (!(d instanceof FormData)) throw new Error("FormData erwartet");
    const file = d.get("file");
    if (!(file instanceof File)) throw new Error("Keine Datei");
    return z.object({ file: z.instanceof(File) }).parse({ file });
  })
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { requireAdmin } = await import("./admin.server");
    await requireAdmin();
    const f = data.file;
    if (!["image/jpeg", "image/png", "image/webp"].includes(f.type) || f.size > 10 * 1024 * 1024) throw new Error("Nur JPG/PNG/WebP bis 10 MB");
    const ext = f.type.split("/")[1] ?? "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabaseAdmin.storage.from("gallery").upload(path, await f.arrayBuffer(), { contentType: f.type });
    if (error) throw new Error("Upload fehlgeschlagen");
    const { data: s } = await supabaseAdmin.storage.from("gallery").createSignedUrl(path, 60 * 60);
    return { ref: `storage:${path}`, url: s?.signedUrl ?? "" };
  });
