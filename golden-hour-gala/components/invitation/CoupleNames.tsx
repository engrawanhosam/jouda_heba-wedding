"use client";
import { motion } from "framer-motion";
import { invitation } from "@/data/invitation";
import { pauseOf } from "./Reveal";
import GoldenBloom from "./GoldenBloom";
import { Glint } from "./Botany";
import { Bokeh } from "./BackgroundLayer";
const EASE = [0.22, 1, 0.36, 1] as const;
const appear = (delay: number) => ({ initial: { opacity: 0, y: 28, filter: "blur(6px)" }, whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }, viewport: { once: true, margin: "-12% 0px" }, transition: { duration: 1.3, delay, ease: EASE } });

export default function CoupleNames() {
  const { groom, bride } = invitation;
  return (
    <section aria-label="العروسان" data-pause={pauseOf("couple")} className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-4 py-24">
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 50% at 50% 50%, rgba(220,195,159,.22), transparent 70%)" }} />
      <Bokeh />
      {[[10, 14], [24, 78], [86, 20], [74, 84], [50, 8], [92, 52], [6, 56]].map(([l, t], i) => <span key={i} aria-hidden className="absolute" style={{ left: `${l}%`, top: `${t}%` }}><Glint className="relative" size={i % 2 ? 10 : 16} delay={`${i * 0.6}s`} dur={`${2.6 + (i % 3)}s`} /></span>)}
      <div className="relative z-10 grid w-[min(94vw,1500px)] items-center gap-6 text-center lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
        <div>
          <motion.p {...appear(0)} className="text-[clamp(1rem,1.8vw,1.6rem)] text-champ/90">{groom.title}</motion.p>
          <motion.h2 {...appear(0.1)} className="champ-text font-amiri text-[clamp(4.5rem,13vw,12rem)] font-bold leading-[1.1]">{groom.name}</motion.h2>
        </div>
        <motion.div {...appear(0.9)} className="mx-auto flex flex-col items-center gap-2">
          <div className="w-[clamp(90px,12vw,170px)]" style={{ height: "clamp(90px,12vw,170px)" }}><GoldenBloom size="100%" id="gb-couple" inView delay={0.9} /></div>
          <span className="font-amiri text-[clamp(2.2rem,4vw,3.6rem)] text-blush">و</span>
        </motion.div>
        <div>
          <motion.p {...appear(1.5)} className="text-[clamp(1rem,1.8vw,1.6rem)] text-champ/90">{bride.title}</motion.p>
          <motion.h2 {...appear(1.6)} className="champ-text font-amiri text-[clamp(4.5rem,13vw,12rem)] font-bold leading-[1.1]">{bride.name}</motion.h2>
        </div>
      </div>
    </section>
  );
}
