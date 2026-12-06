"use client";
import { motion } from "framer-motion";
import { invitation } from "@/data/invitation";
import { pauseOf } from "./Reveal";
import GoldenBloom from "./GoldenBloom";
import CoupleEmblem from "./CoupleEmblem";
import { Bouquet, Glint } from "./Botany";
import { Bokeh } from "./BackgroundLayer";
const EASE = [0.22, 1, 0.36, 1] as const;
const reveal = (delay: number) => ({ initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 1.4, delay, ease: EASE } });

export default function ClosingScene({ onCalm, onReplay }: { onCalm: (v: boolean) => void; onReplay: () => void }) {
  const c = invitation.closing;
  return (
    <motion.section aria-label="الختام" data-pause={pauseOf("closing")} onViewportEnter={() => onCalm(true)} onViewportLeave={() => onCalm(false)} viewport={{ amount: 0.5 }}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(55% 45% at 50% 38%, rgba(220,195,159,.3), transparent 70%)" }} />
      <Bokeh />
      {[[12, 16], [86, 22], [20, 70], [80, 76], [50, 10]].map(([l, t], i) => <span key={i} aria-hidden className="absolute" style={{ left: `${l}%`, top: `${t}%` }}><Glint className="relative" size={i % 2 ? 10 : 16} delay={`${i * 0.7}s`} /></span>)}
      <Bouquet className="pointer-events-none absolute bottom-0 left-0 w-[34vw] max-w-[380px] opacity-90" />
      <Bouquet className="pointer-events-none absolute bottom-0 right-0 w-[34vw] max-w-[380px] opacity-90" />
      <style>{`section[aria-label="الختام"] > svg:last-of-type{transform:scaleX(-1)}`}</style>
      <div className="relative z-10 flex flex-col items-center">
        <div style={{ width: "clamp(110px,16vw,190px)", height: "clamp(110px,16vw,190px)" }}><GoldenBloom size="100%" id="gb-close" inView /></div>
        <motion.div {...reveal(1)} className="mt-4"><CoupleEmblem size={120} id="em-close" tone="light" /></motion.div>
        <motion.p {...reveal(1.6)} className="mt-6 max-w-[30ch] font-amiri text-[clamp(1.4rem,3vw,2.6rem)] leading-[2.1] text-pearl md:max-w-[42ch]">{c.line}</motion.p>
        <motion.div {...reveal(2.2)}>
          <p className="champ-text mt-6 font-amiri text-[clamp(2rem,5vw,4.2rem)] font-bold leading-[1.5]">{invitation.groom.title} {invitation.groom.name}</p>
          <p className="font-amiri text-[clamp(1.4rem,2.6vw,2.2rem)] text-blush">و</p>
          <p className="champ-text font-amiri text-[clamp(2rem,5vw,4.2rem)] font-bold leading-[1.5]">{invitation.bride.title} {invitation.bride.name}</p>
          <p className="mt-5 font-amiri text-[clamp(1.2rem,2vw,1.8rem)] text-champ">{c.thanks}</p>
          <button type="button" onClick={onReplay} className="gold-btn mt-10 min-h-12 rounded-full px-9 py-3 font-bold text-charcoal">{c.button}</button>
        </motion.div>
      </div>
    </motion.section>
  );
}
