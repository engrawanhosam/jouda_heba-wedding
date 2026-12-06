"use client";
import { BusFront, Baby } from "lucide-react";
import { motion } from "framer-motion";
import { invitation } from "@/data/invitation";
import { pauseOf } from "./Reveal";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function GuestDetails() {
  const n = invitation.guestNotes;
  const items = [
    n.transportationNotice && { icon: BusFront, title: "راحتكم تهمّنا", text: n.transportationNotice, bg: "#EEF0E6", ring: "#A8B19A" },
    n.childrenNotice && { icon: Baby, title: "تنويه لطيف", text: n.childrenNotice, bg: "#F6E4DF", ring: "#D7AAA5" },
  ].filter(Boolean) as { icon: typeof BusFront; title: string; text: string; bg: string; ring: string }[];
  if (items.length === 0) return null; // غير معتمدة => لا تظهر ولا يُترك فراغ
  return (
    <section aria-label="تفاصيل للضيوف" data-pause={pauseOf("details")} className="relative w-full px-4 py-[clamp(3rem,7vw,6rem)]">
      <div className={`mx-auto grid w-[min(94vw,1000px)] gap-5 ${items.length > 1 ? "md:grid-cols-2" : "max-w-xl"} md:gap-8`}>
        {items.map((it, i) => (
          <motion.article key={it.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-6% 0px" }} transition={{ duration: 0.9, delay: i * 0.15, ease: EASE }}
            className="flex items-center gap-5 px-6 py-7" style={{ background: it.bg, border: `1px solid ${it.ring}`, borderRadius: i % 2 ? "28px 6px 28px 6px" : "6px 28px 6px 28px", boxShadow: `inset 0 0 0 4px rgba(255,252,247,.6), 0 14px 26px -18px ${it.ring}` }}>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pearl" style={{ border: `1.5px solid ${it.ring}` }}><it.icon size={26} strokeWidth={1.5} className="text-charcoal" aria-hidden /></span>
            <div><h3 className="font-amiri text-2xl font-bold text-charcoal">{it.title}</h3><p className="mt-1 text-[1.05rem] leading-relaxed text-charcoal/90">{it.text}</p></div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
