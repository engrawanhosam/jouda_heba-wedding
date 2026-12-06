import { invitation } from "@/data/invitation";
import { getWeddingDate } from "./time";
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
/** يعيد نص ICS أو null إذا لم يُحدَّد التاريخ (لا نخترع موعداً). لا يوجد DTEND لأن وقت النهاية غير محدد. */
export function buildIcs(): string | null {
  const start = getWeddingDate();
  if (!start) return null;
  const { venue, calendar } = invitation;
  const p = (n: number) => String(n).padStart(2, "0");
  const fmt = (d: Date) => `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}T${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}Z`;
  const location = [venue.name, venue.locationText].filter(Boolean).join(" — ");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Golden Hour Gala//AR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT", `UID:golden-hour-gala-${fmt(start)}@invitation`, `DTSTAMP:${fmt(new Date())}`, `DTSTART:${fmt(start)}`,
    `SUMMARY:${esc(calendar.title)}`, `LOCATION:${esc(location)}`, `DESCRIPTION:${esc(calendar.description)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}
export function downloadIcs(): boolean {
  const ics = buildIcs();
  if (!ics) return false;
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = "wedding-judah-huda.ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}
export function mapsHref(): string {
  const { venue } = invitation;
  if (venue.mapsUrl) return venue.mapsUrl;
  const q = [venue.name, venue.locationText].filter(Boolean).join(" ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
