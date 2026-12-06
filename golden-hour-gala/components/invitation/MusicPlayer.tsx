"use client";
import { Music2, Pause, Play } from "lucide-react";
export default function MusicPlayer({ playing, available, onToggle }: { playing: boolean; available: boolean; onToggle: () => void }) {
  if (!available) return null;
  const label = playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى";
  return (
    <button type="button" onClick={onToggle} aria-label={label} aria-pressed={playing}
      className="gold-btn fixed z-40 flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-charcoal"
      style={{ top: "calc(env(safe-area-inset-top) + 12px)", insetInlineStart: 12, backdropFilter: "blur(6px)" }}>
      {playing ? (
        <span aria-hidden className="flex h-4 items-end gap-[3px]">{[0, 0.25, 0.5].map((d) => <span key={d} className="w-[3px] origin-bottom rounded-full bg-gold" style={{ height: "100%", animation: `eq 1s ease-in-out ${d}s infinite` }} />)}</span>
      ) : <Music2 size={17} strokeWidth={1.6} className="text-gold" aria-hidden />}
      <span>{label}</span>
      {playing ? <Pause size={15} aria-hidden className="text-gold" /> : <Play size={15} aria-hidden className="text-gold" />}
    </button>
  );
}
