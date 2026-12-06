import { invitation } from "@/data/invitation";
import { sanitize, LIMITS } from "./validation";

export type Wish = { id: string; guest_name: string; message: string; created_at: string };
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const isSharedStorage = Boolean(URL_ && KEY);
const LOCAL_KEY = "ghg-local-wishes";
const COOLDOWN_KEY = "ghg-last-wish";

const headers = (): HeadersInit => ({ apikey: KEY as string, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" });

function readLocal(): Wish[] {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]") as Wish[]; } catch { return []; }
}

/** الرسائل المعتمدة فقط (من Supabase، أو من هذا الجهاز في وضع المعاينة). */
export async function fetchWishes(): Promise<Wish[]> {
  if (!isSharedStorage) return readLocal();
  const r = await fetch(`${URL_}/rest/v1/wishes?select=id,guest_name,message,created_at&status=eq.approved&order=created_at.desc&limit=100`, { headers: headers(), cache: "no-store" });
  if (!r.ok) throw new Error("fetch_failed");
  return (await r.json()) as Wish[];
}

export function cooldownRemaining(): number {
  try {
    const last = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
    return Math.max(0, Math.ceil((last + invitation.wishes.cooldownSeconds * 1000 - Date.now()) / 1000));
  } catch { return 0; }
}

/** يضيف تهنئة. لا يُرسل الحالة (status) أبداً: قاعدة البيانات هي التي تحدد pending/approved. */
export async function addWish(nameRaw: string, messageRaw: string): Promise<Wish> {
  const guest_name = sanitize(nameRaw, LIMITS.name);
  const message = sanitize(messageRaw, LIMITS.message);
  const wish: Wish = { id: crypto.randomUUID(), guest_name, message, created_at: new Date().toISOString() };
  if (isSharedStorage) {
    const r = await fetch(`${URL_}/rest/v1/wishes`, { method: "POST", headers: { ...headers(), Prefer: "return=minimal" }, body: JSON.stringify({ guest_name, message }) });
    if (!r.ok) throw new Error("insert_failed");
  } else {
    localStorage.setItem(LOCAL_KEY, JSON.stringify([wish, ...readLocal()].slice(0, 100)));
  }
  try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch { /* ignore */ }
  return wish;
}
