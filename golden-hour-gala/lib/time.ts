import { invitation } from "@/data/invitation";
/** يعيد كائن Date للموعد أو null إن لم يُحدَّد التاريخ أو كان غير صالح. */
export function getWeddingDate(): Date | null {
  const v = invitation.event.weddingDateTime;
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}
export function formatWeddingDate(d: Date): { weekday: string; full: string } {
  const tz = invitation.event.timezone;
  return {
    weekday: new Intl.DateTimeFormat("ar", { timeZone: tz, weekday: "long" }).format(d),
    full: new Intl.DateTimeFormat("ar", { timeZone: tz, day: "numeric", month: "long", year: "numeric" }).format(d),
  };
}
