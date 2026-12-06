"use client";
import { useState } from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { invitation } from "@/data/invitation";
import Reveal, { pauseOf } from "./Reveal";
import ActionButtons from "./ActionButtons";
import { BloomSvg } from "./Botany";

export default function VenueSection() {
  const v = invitation.venue;
  const [failed, setFailed] = useState(false);
  return (
    <section aria-label="موقع الحفل" data-pause={pauseOf("venue")} className="relative w-full overflow-hidden px-4 py-[clamp(4rem,9vw,8rem)]">
      <Reveal className="relative z-10 mx-auto w-[min(94vw,1300px)]">
        <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-[5%]">
          <div className="relative">
            <div className="frame relative p-3 md:p-4" style={{ background: "#FFFCF7", borderRadius: "28px 28px 18px 18px" }}>
              {failed ? (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 rounded-2xl bg-blush/40 text-mocha" role="img" aria-label="مكان صورة الصالة">
                  <Building2 strokeWidth={1.2} size={44} className="text-gold" /><span className="text-sm">ستظهر صورة {v.name} هنا</span>
                </div>
              ) : (
                <Image src={v.image} alt={v.imageAlt} width={1600} height={1000} sizes="(max-width: 1024px) 94vw, 780px" loading="lazy" onError={() => setFailed(true)} className="rounded-2xl" style={{ width: "100%", height: "auto", display: "block" }} />
              )}
            </div>
            <BloomSvg size={80} set="ivory" className="absolute -right-6 -top-7" /><BloomSvg size={58} set="blush" className="absolute -left-5 -top-5" />
            <BloomSvg size={70} set="peach" className="absolute -bottom-7 -left-6" /><BloomSvg size={54} set="rose" className="absolute -bottom-5 right-8" />
          </div>
          <div className="text-center lg:text-start">
            <h2 className="gold-text font-amiri text-[clamp(2rem,4vw,3.6rem)] font-bold leading-snug">{v.heading}</h2>
            <p className="mt-5 font-amiri text-[clamp(1.8rem,3.4vw,3.2rem)] font-bold text-charcoal">{v.name}</p>
            {v.locationText && <p className="mt-2 text-[clamp(1.05rem,1.6vw,1.4rem)] text-mocha">{v.locationText}</p>}
          </div>
        </div>
        <ActionButtons />
      </Reveal>
    </section>
  );
}
