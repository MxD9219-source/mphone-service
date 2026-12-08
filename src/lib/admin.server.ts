import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { SESSION_MINUTES } from "./pin-rules";

const COOKIE = "mphone_admin";
const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");

export async function hashPin(pin: string, saltHex?: string) {
  const salt = saltHex ?? hex(crypto.getRandomValues(new Uint8Array(16)).buffer as ArrayBuffer);
  const saltBytes = new Uint8Array(salt.match(/../g)!.map((h) => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: saltBytes, iterations: 100000 }, key, 256);
  return `${salt}:${hex(bits)}`;
}

export async function verifyPin(pin: string, stored: string) {
  const [salt, expected] = stored.split(":");
  if (!salt || !expected) return false;
  const actual = (await hashPin(pin, salt)).split(":")[1] ?? "";
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= actual.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

const sha = async (s: string) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));

export async function createSession() {
  const token = hex(
    crypto.getRandomValues(new Uint8Array(32)).buffer as ArrayBuffer
  );

  const expires = new Date(Date.now() + SESSION_MINUTES * 60_000);

  await supabaseAdmin
    .from("admin_sessions")
    .delete()
    .lt("expires_at", new Date().toISOString());

  const { error } = await supabaseAdmin
    .from("admin_sessions")
    .insert({
      token_hash: await sha(token),
      expires_at: expires.toISOString(),
    });

  if (error) {
    console.error("Admin-Sitzung konnte nicht gespeichert werden:", error);
    throw new Error(`Sitzung konnte nicht gespeichert werden: ${error.message}`);
  }

  setCookie(COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MINUTES * 60,
  });
}

/** Returns true and extends the session when the request carries a valid admin cookie. */
export async function checkSession() {
  const token = getCookie(COOKIE);
  if (!token) return false;
  const h = await sha(token);
  const { data } = await supabaseAdmin.from("admin_sessions").select("expires_at").eq("token_hash", h).maybeSingle();
  if (!data || new Date(data.expires_at).getTime() < Date.now()) return false;
  const expires = new Date(Date.now() + SESSION_MINUTES * 60_000).toISOString();
  await supabaseAdmin.from("admin_sessions").update({ expires_at: expires }).eq("token_hash", h);
  setCookie(COOKIE, token, { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: SESSION_MINUTES * 60 });
  return true;
}

export async function requireAdmin() {
  if (!(await checkSession())) throw new Error("Nicht angemeldet");
}

export async function destroySession() {
  const token = getCookie(COOKIE);
  if (token) await supabaseAdmin.from("admin_sessions").delete().eq("token_hash", await sha(token));
  deleteCookie(COOKIE, { path: "/" });
}

export async function resolveImages<T extends { gallery: { before: string; after: string }[] }>(c: T): Promise<T> {
  const paths = c.gallery.flatMap((g) => [g.before, g.after]).filter((p) => p.startsWith("storage:")).map((p) => p.slice(8));
  if (!paths.length) return c;
  const { data } = await supabaseAdmin.storage.from("gallery").createSignedUrls(paths, 60 * 60 * 24 * 7);
  const map = new Map((data ?? []).map((d) => [d.path ?? "", d.signedUrl]));
  const fix = (p: string) => (p.startsWith("storage:") ? map.get(p.slice(8)) ?? "" : p);
  return { ...c, gallery: c.gallery.map((g) => ({ ...g, beforeUrl: fix(g.before), afterUrl: fix(g.after) })) };
}
