"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { invitation } from "@/data/invitation";
import WaxSeal from "./WaxSeal";
import Monogram from "./Monogram";
import { Silk, GarlandRow, Corner, Dove, Sparkle, Heart } from "./Ornaments";
import { BloomSvg, LeafG } from "./Botany";

type Stage = "idle" | "seal" | "flap" | "rise" | "leave";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function OpeningEnvelope({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [flapBehind, setFlapBehind] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)); };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const start = () => {
    if (stage !== "idle") return;
    onOpen();                                      // لفتة المستخدم: الموسيقى + تحميل المحتوى خلف المظروف
    setStage("seal");                              // الختم يُضغط ويتوهج ثم يتلاشى
    later(() => setStage("flap"), 750);            // الغطاء ينفتح
    later(() => setFlapBehind(true), 750 + 430);   // عند زاوية 90° ننقله خلف البطاقة
    later(() => setStage("rise"), 1800);           // البطاقة تصعد من الجيب
    later(() => setStage("leave"), 3000);          // انتقال هادئ إلى الدعوة
    later(onDone, 3900);
  };
  const skip = () => { timers.current.forEach(clearTimeout); onOpen(); setStage("leave"); later(onDone, 600); };

  const flapOpen = stage === "flap" || stage === "rise" || stage === "leave";
  const rising = stage === "rise" || stage === "leave";
  const idle = stage === "idle";

  return (
    <motion.div className="velvet fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden" role="dialog" aria-label="مظروف الدعوة"
      style={{ height: "100svh", paddingTop: "calc(env(safe-area-inset-top) + 44px)", paddingBottom: "env(safe-area-inset-bottom)" }}
      initial={{ opacity: 0 }} animate={{ opacity: stage === "leave" ? 0 : 1 }} transition={{ duration: stage === "leave" ? 0.9 : 1, ease: EASE }}>
      {/* وهج الغروب خلف المظروف */}
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 40% at 50% 62%, rgba(246,200,130,.38), transparent 70%), radial-gradient(90% 30% at 50% 100%, rgba(232,160,120,.28), transparent 70%)" }} />
      <GarlandRow className="absolute left-0 top-0 z-0" />
      <Silk className="absolute -top-3 right-0 z-0 h-[30svh] w-[40vw] max-w-[220px] opacity-60" />
      <Corner pos="bl" className="w-28 md:w-60" />
      <Corner pos="br" className="w-28 md:w-60" />
      <Dove className="left-[8%] top-[26%] h-8 w-12 md:h-11 md:w-16" dur="9s" />
      <Dove className="right-[9%] top-[38%] h-7 w-11 md:h-10 md:w-14" dur="11s" delay="-4s" />
      <Sparkle className="left-[22%] top-[16%]" delay="0.2s" /><Sparkle className="right-[18%] top-[22%]" size={12} delay="1s" />
      <Sparkle className="left-[8%] top-[58%]" size={12} color="#F4DDB0" delay="1.6s" /><Sparkle className="right-[12%] bottom-[30%]" delay="0.8s" />

      <motion.div className="relative z-10 flex flex-col items-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: idle ? 1 : 0, y: 0 }} transition={{ duration: idle ? 1.1 : 0.35, delay: idle ? 0.3 : 0, ease: EASE }}>
        <p dir="ltr" className="font-cormorant text-[0.7rem] italic tracking-[0.3em] text-champ sm:text-sm">{invitation.opening.tagline}</p>
        <p className="mt-3 max-w-[20rem] px-3 text-center font-amiri text-[1.15rem] leading-[1.95] text-warm sm:max-w-md sm:text-[1.45rem]">{invitation.opening.line}</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: stage === "leave" ? 1.06 : 1, y: 0 }} transition={{ duration: stage === "leave" ? 0.9 : 1.2, delay: idle ? 0.15 : 0, ease: EASE }}
        className="relative z-10 mt-14 sm:mt-20" style={{ width: "min(86vw, 440px)", aspectRatio: "3 / 2" }}>
        <div aria-hidden className="absolute -bottom-5 left-[5%] right-[5%] h-7 rounded-[50%]" style={{ background: "radial-gradient(closest-side, rgba(0,0,0,.5), transparent)", filter: "blur(7px)" }} />
        {/* الخلف: بطانة مخملية ليلية */}
        <div className="absolute inset-0 rounded-[8px]" style={{ zIndex: 0, background: "linear-gradient(160deg,#35496A,#22324A)", boxShadow: "0 20px 44px -20px rgba(0,0,0,.6)" }} />
        {/* البطاقة */}
        <motion.div className="paper-texture absolute left-[6%] right-[6%] top-[7%] flex flex-col items-center justify-center rounded-[4px]"
          style={{ height: "86%", zIndex: 2, border: "1.5px solid #DCC39F", boxShadow: "0 8px 20px -8px rgba(0,0,0,.45)" }}
          initial={false} animate={rising ? { y: "-72%" } : { y: 0 }} transition={{ duration: 1.1, ease: EASE }}>
          <div className="pointer-events-none absolute inset-[5px] rounded-[2px] border border-champ/60" />
          <BloomSvg size={34} set="ivory" className="absolute -top-3 left-3" /><BloomSvg size={26} set="peach" className="absolute -top-2 right-5" />
          <Monogram size={58} />
          <p className="mt-1 font-amiri text-base text-berry">{invitation.opening.label}</p>
          <Heart size={12} color="#C9A66B" className="mt-1" />
        </motion.div>
        {/* الجيب الأمامي */}
        <div className="pointer-events-none absolute inset-0" style={{ zIndex: 3 }}>
          <div className="absolute inset-0" style={{ clipPath: "polygon(0 0, 52% 54%, 0 100%)", background: "linear-gradient(100deg,#FFF9EE,#EEDFC6)" }} />
          <div className="absolute inset-0" style={{ clipPath: "polygon(100% 0, 48% 54%, 100% 100%)", background: "linear-gradient(260deg,#FFF9EE,#EAD9BD)" }} />
          <div className="absolute inset-0 rounded-b-[8px]" style={{ clipPath: "polygon(0 100%, 50% 46%, 100% 100%)", background: "linear-gradient(180deg,#FFFBF2,#F0E1C8)" }} />
        </div>
        <div aria-hidden className="pointer-events-none absolute -bottom-4 -left-5 w-[34%]" style={{ zIndex: 4 }}>
          <svg viewBox="0 0 100 80" className="block w-full"><path d="M10 78C30 60 50 50 80 38" stroke="#6F7D52" strokeWidth="2.5" fill="none" strokeLinecap="round" /><LeafG x={24} y={54} rot={-40} s={0.7} fill="#7F8E5E" /><LeafG x={46} y={58} rot={-15} s={0.7} fill="#9AA77C" /></svg>
        </div>
        <div aria-hidden className="pointer-events-none absolute -bottom-3 left-1 w-[18%]" style={{ zIndex: 4 }}><BloomSvg size={80} set="ivory" className="h-auto w-full" /></div>
        <div aria-hidden className="pointer-events-none absolute -bottom-2 left-[16%] w-[11%]" style={{ zIndex: 4 }}><BloomSvg size={60} set="peach" className="h-auto w-full" /></div>
        <div aria-hidden className="pointer-events-none absolute -right-3 -top-3 w-[13%]" style={{ zIndex: 6 }}><BloomSvg size={60} set="mist" className="h-auto w-full" /></div>
        {/* الغطاء */}
        <motion.div className="absolute left-0 right-0 top-0" style={{ height: "56%", transformOrigin: "50% 0", transformPerspective: 1100, transformStyle: "preserve-3d", zIndex: flapBehind ? 1 : 5 }}
          initial={false} animate={{ rotateX: flapOpen ? 180 : 0 }} transition={{ duration: 1, ease: EASE }}>
          <div className="absolute inset-0" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)", background: "linear-gradient(180deg,#FFFBF2,#EEDFC6)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }} />
          <div className="absolute inset-0" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)", background: "linear-gradient(0deg,#2E4260,#46608A)", transform: "rotateX(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }} />
        </motion.div>
        {/* الختم الذهبي */}
        <div className="absolute left-1/2" style={{ top: "56%", transform: "translate(-50%, -50%)", zIndex: 7 }}><WaxSeal size={86} pressed={!idle} onPress={start} /></div>
      </motion.div>

      <motion.div className="relative z-10 mt-12 flex flex-col items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: idle ? 1 : 0 }} transition={{ duration: idle ? 0.8 : 0.3, delay: idle ? 1 : 0 }}>
        <button type="button" onClick={start} className="gold-btn min-h-12 rounded-full px-10 py-3 font-sans text-[1.1rem] font-bold text-berry transition active:scale-[0.97]">{invitation.opening.button}</button>
        {idle && <button type="button" onClick={skip} className="min-h-10 px-3 text-sm text-champ underline-offset-4 hover:underline">تخطّي الحركة</button>}
      </motion.div>
    </motion.div>
  );
}
