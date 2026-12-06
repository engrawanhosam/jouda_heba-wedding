import { invitation } from "@/data/invitation";
import Reveal, { pauseOf } from "./Reveal";
import { GoldFlower, Bouquet } from "./Botany";
function Host({ label, name, delay }: { label: string; name: string; delay: number }) {
  return (
    <Reveal delay={delay} className="px-3 text-center">
      <p className="text-[clamp(.9rem,1.8vw,1.5rem)] text-mocha">{label}</p>
      <p className="mt-2 font-amiri text-[clamp(1.25rem,3.2vw,3.2rem)] font-bold leading-snug text-charcoal">{name}</p>
    </Reveal>
  );
}
export default function FamilyHosts() {
  const f = invitation.families;
  return (
    <section aria-label="الأسرتان" data-pause={pauseOf("hosts")} className="relative w-full overflow-hidden px-4 py-[clamp(4rem,9vw,8rem)]">
      <div className="relative z-10 mx-auto grid w-[min(94vw,1300px)] grid-cols-[1fr_auto_1fr] items-center gap-2 md:gap-10">
        <Host label={f.groomFather.label} name={f.groomFather.name} delay={0} />
        <div aria-hidden className="flex flex-col items-center gap-3 self-stretch">
          <span className="w-px flex-1" />
          <GoldFlower size={44} id="hosts" />
          <span className="w-px flex-1" />
        </div>
        <Host label={f.brideFather.label} name={f.brideFather.name} delay={0.2} />
      </div>
    </section>
  );
}
