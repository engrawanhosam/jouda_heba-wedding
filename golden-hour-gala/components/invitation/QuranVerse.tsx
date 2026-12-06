import { invitation } from "@/data/invitation";
import Reveal, { pauseOf } from "./Reveal";
import { Bouquet, BloomSvg } from "./Botany";
export default function QuranVerse() {
  return (
    <section aria-label="الآية الكريمة" data-pause={pauseOf("verse")} className="relative flex min-h-[100svh] w-full items-center overflow-hidden px-4 py-[clamp(4rem,9vw,8rem)]">
      <Reveal className="relative z-10 mx-auto w-[min(94vw,1150px)] text-center">
        <p className="font-amiri text-[clamp(1.5rem,3vw,2.6rem)] text-gold">{invitation.basmala}</p>
        <div className="frame relative mx-auto mt-8 rounded-[28px] px-6 py-12 md:px-[8%] md:py-[clamp(3rem,6vw,5.5rem)]" style={{ background: "rgba(255,252,247,.82)", backdropFilter: "blur(2px)" }}>
          <BloomSvg size={64} set="ivory" className="absolute -top-8 right-8" /><BloomSvg size={52} set="blush" className="absolute -top-6 left-10" />
          <BloomSvg size={52} set="peach" className="absolute -bottom-6 right-12" /><BloomSvg size={64} set="rose" className="absolute -bottom-8 left-8" />
          <p className="font-amiri text-[clamp(1.55rem,3.3vw,3rem)] leading-[2.45] text-charcoal">{invitation.verse}</p>
          <div className="mt-6 flex items-center justify-center gap-3"><span className="hairline w-16 md:w-40" /><span className="h-2 w-2 rotate-45 bg-champ" /><span className="hairline w-16 md:w-40" /></div>
          <p className="mt-4 text-[clamp(.95rem,1.5vw,1.25rem)] text-mocha">{invitation.verseSource}</p>
        </div>
      </Reveal>
    </section>
  );
}
