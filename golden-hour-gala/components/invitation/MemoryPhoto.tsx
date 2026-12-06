"use client";
import { useState } from "react";
import Image from "next/image";
import { Flower2 } from "lucide-react";
import { invitation } from "@/data/invitation";
import Reveal, { pauseOf } from "./Reveal";
import { BloomSvg, Bouquet } from "./Botany";

export default function MemoryPhoto() {
  const { memory } = invitation;
  const [failed, setFailed] = useState(false);
  return (
    <section aria-label="صورة تذكارية" data-pause={pauseOf("memory")} className="relative w-full overflow-hidden px-4 py-[clamp(4rem,9vw,8rem)]">
      <Reveal className="relative z-10 mx-auto grid w-[min(94vw,1250px)] items-center gap-10 md:grid-cols-2 md:gap-[8%]" scale={0.98}>
        <div className="relative mx-auto w-full max-w-[26rem] md:max-w-[32rem]">
          <div className="frame relative p-3 md:p-4" style={{ background: "#FFFCF7", borderRadius: 22 }}>
            {failed ? (
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-2xl bg-blush/40 text-mocha" role="img" aria-label="مكان الصورة التذكارية">
                <Flower2 strokeWidth={1.2} size={40} className="text-gold" /><span className="px-6 text-sm">ستظهر الصورة التذكارية هنا</span>
              </div>
            ) : (
              <Image src={memory.image} alt={memory.alt} width={1000} height={1250} sizes="(max-width: 768px) 90vw, 520px" loading="lazy" onError={() => setFailed(true)} className="rounded-2xl" style={{ width: "100%", height: "auto", display: "block" }} />
            )}
          </div>
          <BloomSvg size={78} set="ivory" className="absolute -right-6 -top-6" /><BloomSvg size={56} set="blush" className="absolute -left-5 top-10" /><BloomSvg size={66} set="peach" className="absolute -bottom-6 -left-4" />
        </div>
        <div className="text-center md:text-start">
          <p dir="ltr" className="font-cormorant text-sm italic tracking-[0.3em] text-gold md:text-left">{memory.label}</p>
          <p className="mt-4 font-amiri text-[clamp(1.5rem,3vw,2.8rem)] leading-[2.1] text-charcoal">{memory.caption}</p>
        </div>
      </Reveal>
    </section>
  );
}
