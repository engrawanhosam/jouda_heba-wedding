"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { invitation } from "@/data/invitation";
import { getRemaining, type Remaining } from "@/lib/countdown";
import { getWeddingDate } from "@/lib/time";

const nf = new Intl.NumberFormat("ar", { useGrouping: false, minimumIntegerDigits: 2 });
const COLORS = ["#C58C69", "#B99A6D", "#78856F", "#9FBBD1"];

function Dial({ value, label, max, color }: { value: number | null; label: string; max: number; color: string }) {
  const R = 30, Cc = 2 * Math.PI * R;
  const frac = value === null ? 0 : Math.min(value / max, 1);
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[4.6rem] w-[4.6rem] sm:h-24 sm:w-24 lg:h-28 lg:w-28">
        <svg viewBox="0 0 72 72" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="36" cy="36" r={R} fill="#FFFCF7" stroke="#EFE0CF" strokeWidth="3.5" />
          <circle cx="36" cy="36" r={R} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={Cc} strokeDashoffset={Cc * (1 - frac)} style={{ transition: "stroke-dashoffset .9s cubic-bezier(.22,1,.36,1)" }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden" dir="ltr">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={value ?? "x"} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: .45, ease: [0.22, 1, 0.36, 1] }} className="font-amiri text-[1.7rem] font-bold text-charcoal sm:text-4xl">
              {value === null ? "٠٠" : nf.format(value)}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <span className="mt-2 text-sm text-mocha md:text-base">{label}</span>
    </div>
  );
}

/** يُعرض فقط عند تحديد weddingDateTime. */
export default function Countdown() {
  const target = getWeddingDate();
  const [rem, setRem] = useState<Remaining | null>(null);
  useEffect(() => {
    if (!target) return;
    const tick = () => setRem(getRemaining(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target?.getTime()]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!target) return null;
  if (rem?.done) return <p className="font-amiri text-[clamp(1.5rem,3vw,2.4rem)] leading-loose text-gold">{invitation.event.doneMessage}</p>;
  return (
    <div className="mx-auto grid max-w-lg grid-cols-4 gap-1 md:gap-3" role="timer" aria-label="العدّ التنازلي لموعد الزفاف">
      <Dial value={rem ? rem.days : null} label="يوم" max={100} color={COLORS[0]} />
      <Dial value={rem ? rem.hours : null} label="ساعة" max={24} color={COLORS[1]} />
      <Dial value={rem ? rem.minutes : null} label="دقيقة" max={60} color={COLORS[2]} />
      <Dial value={rem ? rem.seconds : null} label="ثانية" max={60} color={COLORS[3]} />
    </div>
  );
}
