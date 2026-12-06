"use client";
import { useState } from "react";
import { CalendarPlus, Navigation } from "lucide-react";
import { downloadIcs, mapsHref } from "@/lib/calendar";
import { getWeddingDate } from "@/lib/time";

const base = "gold-btn flex min-h-[3.5rem] flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-[1rem] font-bold text-charcoal md:text-[1.1rem]";
export default function ActionButtons() {
  const hasDate = Boolean(getWeddingDate());
  const [note, setNote] = useState("");
  return (
    <div className="mx-auto mt-8 w-full max-w-xl">
      <div className="flex gap-3">
        <button type="button" disabled={!hasDate} onClick={() => setNote(downloadIcs() ? "" : "تحديد التاريخ مطلوب لحفظ الموعد.")} className={base}><CalendarPlus size={20} strokeWidth={1.7} className="text-gold" aria-hidden />احفظوا الموعد</button>
        <a href={mapsHref()} target="_blank" rel="noopener noreferrer" className={base}><Navigation size={20} strokeWidth={1.7} className="text-gold" aria-hidden />توجّهوا إلينا</a>
      </div>
      {!hasDate && <p className="mt-3 text-center text-sm text-mocha">سيتم تفعيل «احفظوا الموعد» فور تحديد تاريخ الزفاف.</p>}
      {note && <p role="status" className="mt-3 text-center text-sm text-mocha">{note}</p>}
    </div>
  );
}
