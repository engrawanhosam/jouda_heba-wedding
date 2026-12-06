import { invitation } from "@/data/invitation";
import Reveal, { pauseOf } from "./Reveal";
import CoupleEmblem from "./CoupleEmblem";
export default function InvitationText() {
  return (
    <section aria-label="نص الدعوة" data-pause={pauseOf("invite")} className="relative flex min-h-[70svh] w-full items-center overflow-hidden px-5 py-[clamp(4rem,9vw,8rem)]">
      <Reveal className="mx-auto w-[min(94vw,1000px)] text-center">
        <CoupleEmblem size={130} id="inv" className="mx-auto" />
        <p className="mx-auto mt-6 max-w-[22ch] font-amiri text-[clamp(1.9rem,4.6vw,4rem)] font-bold leading-[1.9] text-charcoal md:max-w-[30ch]">{invitation.inviteText}</p>
        <div className="hairline mx-auto mt-7 w-40 md:w-72" />
      </Reveal>
    </section>
  );
}
