"use client";
import QuranVerse from "./QuranVerse";
import FamilyHosts from "./FamilyHosts";
import InvitationText from "./InvitationText";
import CoupleNames from "./CoupleNames";
import MemoryPhoto from "./MemoryPhoto";
import WeddingDate from "./WeddingDate";
import VenueSection from "./VenueSection";
import GuestDetails from "./GuestDetails";
import Guestbook from "./Guestbook";
import ClosingScene from "./ClosingScene";
import { invitation } from "@/data/invitation";
import { GarlandRow, Corner, Wave, Dove } from "./Ornaments";

const C = { cream: "#F8F1E8", apricot: "#FBE8D4", sage: "#E4EBDD", mist: "#E3EAEF", champ: "#F3EAD6", blush: "#F6E3DC", navy: "#1E2B40" };

/** شريط ملوّن بعرض الشاشة كاملاً، ينتهي بموجة بلون القسم التالي */
function Band({ bg, next, children, corners = [] }: { bg: string; next?: string; children: React.ReactNode; corners?: ("tl" | "tr" | "bl" | "br")[] }) {
  return (
    <div style={{ background: bg }} className="relative overflow-hidden">
      {corners.map((c) => <Corner key={c} pos={c} />)}
      <div className="relative z-10">{children}</div>
      {next && <Wave color={next} />}
    </div>
  );
}

/** الأقسام بالترتيب: الآية، الآباء، نص الدعوة، العروسان، الصورة، الموعد، المكان، التفاصيل، التهاني، الختام */
export default function InvitationContent({ onCalm, onReplay }: { onCalm: (v: boolean) => void; onReplay: () => void }) {
  const hasNotes = Boolean(invitation.guestNotes.transportationNotice || invitation.guestNotes.childrenNotice);
  return (
    <main className="relative z-[2] w-full overflow-hidden" style={{ background: C.cream }}>
      <div style={{ paddingTop: "env(safe-area-inset-top)", background: C.cream }}><GarlandRow className="pt-1" /></div>
      <Band bg={C.cream} next={C.apricot} corners={["tl", "tr"]}><QuranVerse /></Band>
      <Band bg={C.apricot} next={C.cream}>
        <Dove className="left-[6%] top-[10%] h-8 w-12 md:h-11 md:w-16" dur="9s" tone="#FFFDF8" />
        <Dove className="right-[6%] bottom-[14%] h-7 w-11 md:h-10 md:w-14" dur="11s" delay="-3s" tone="#FFFDF8" />
        <FamilyHosts />
      </Band>
      <Band bg={C.cream} next={C.navy} corners={["bl", "br"]}><InvitationText /></Band>
      <div className="velvet relative overflow-hidden">
        <Corner pos="bl" className="w-28 md:w-60" /><Corner pos="br" className="w-28 md:w-60" />
        <div className="relative z-10"><CoupleNames /></div>
        <Wave color={C.sage} />
      </div>
      <Band bg={C.sage} next={C.mist} corners={["tl", "br"]}><MemoryPhoto /></Band>
      <Band bg={C.mist} next={C.cream} corners={["tr", "bl"]}><WeddingDate /></Band>
      <Band bg={C.cream} next={hasNotes ? C.champ : C.blush} corners={["tl", "br"]}><VenueSection /></Band>
      {hasNotes && (
        <Band bg={C.champ} next={C.blush}>
          <Dove className="right-[8%] top-[8%] h-7 w-11 md:h-10 md:w-14" dur="10s" tone="#FFFDF8" />
          <GuestDetails />
        </Band>
      )}
      <Band bg={C.blush} next={C.navy} corners={["tr", "bl"]}><Guestbook /></Band>
      <div className="velvet relative overflow-hidden">
        <Corner pos="tl" className="w-28 md:w-60" /><Corner pos="tr" className="w-28 md:w-60" />
        <div className="relative z-10"><ClosingScene onCalm={onCalm} onReplay={onReplay} /></div>
      </div>
    </main>
  );
}
