"use client";
import { Pause, Play } from "lucide-react";
export default function AutoScrollControls({ running, finished, progress, onToggle }: { running: boolean; finished: boolean; progress: number; onToggle: () => void }) {
  if (finished) return null;
  return (
    <div data-autoscroll-ignore className="fixed left-1/2 z-40 -translate-x-1/2" style={{ bottom: "calc(env(safe-area-inset-bottom) + 14px)" }}>
      <button type="button" onClick={onToggle} aria-label={running ? "إيقاف العرض" : "متابعة العرض"} className="gold-btn relative flex min-h-11 items-center gap-2 overflow-hidden rounded-full px-5 text-sm font-medium text-charcoal" style={{ backdropFilter: "blur(6px)" }}>
        {running ? <Pause size={15} className="text-gold" aria-hidden /> : <Play size={15} className="text-gold" aria-hidden />}
        <span>{running ? "إيقاف العرض" : "متابعة العرض"}</span>
        <span aria-hidden className="absolute inset-x-3 bottom-[5px] h-[2px] overflow-hidden rounded-full bg-champ/40">
          <span className="block h-full origin-right rounded-full bg-gold" style={{ transform: `scaleX(${progress})` }} />
        </span>
      </button>
    </div>
  );
}
