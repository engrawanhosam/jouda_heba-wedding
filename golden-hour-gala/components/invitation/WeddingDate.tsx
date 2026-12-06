"use client";
import { invitation } from "@/data/invitation";
import { getWeddingDate, formatWeddingDate } from "@/lib/time";
import Reveal, { pauseOf } from "./Reveal";
import Countdown from "./Countdown";
import { GoldFlower, Bouquet } from "./Botany";

export default function WeddingDate() {
  const e = invitation.event;
  const d = getWeddingDate();
  const f = d ? formatWeddingDate(d) : null;
  return (
    <section aria-label="موعد الزفاف" data-pause={pauseOf("date")} className="relative w-full overflow-hidden px-4 py-[clamp(4rem,9vw,8rem)]">
      <Reveal className="relative z-10 mx-auto grid w-[min(94vw,1250px)] items-center gap-10 md:grid-cols-2 md:gap-[6%]">
        {/* قرص ساعة ذهبية */}
        <div className="relative mx-auto aspect-square w-[min(78vw,400px)]">
          <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            <defs><linearGradient id="clk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F0DCB0" /><stop offset=".5" stopColor="#C9A66B" /><stop offset="1" stopColor="#B99A6D" /></linearGradient></defs>
            <circle cx="200" cy="200" r="190" fill="rgba(255,252,247,.85)" stroke="url(#clk)" strokeWidth="3" />
            <circle cx="200" cy="200" r="178" fill="none" stroke="url(#clk)" strokeWidth="1" />
            {Array.from({ length: 60 }).map((_, i) => <line key={i} x1="200" y1="26" x2="200" y2={i % 5 === 0 ? 40 : 33} stroke="#B99A6D" strokeWidth={i % 5 === 0 ? 2 : 1} transform={`rotate(${i * 6} 200 200)`} />)}
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d="M200 52c6 8 6 18 0 26c-6-8-6-18 0-26z" fill="#E8C5BC" stroke="#D7AAA5" strokeWidth=".8" transform={`rotate(${i * 45} 200 200)`} />)}
            <circle cx="200" cy="200" r="118" fill="none" stroke="#DCC39F" strokeWidth="1" strokeDasharray="2 5" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <GoldFlower size={88} id="clock" />
            <p className="mt-3 font-amiri text-[clamp(1.1rem,2vw,1.6rem)] font-bold text-charcoal">{e.timeText}</p>
          </div>
        </div>
        <div className="text-center md:text-start">
          <p className="font-amiri text-[clamp(1.4rem,2.8vw,2.5rem)] leading-[2.1] text-charcoal">{e.phrase}</p>
          {f ? (
            <div className="mt-6">
              <p className="gold-text font-amiri text-[clamp(2rem,4.2vw,3.8rem)] font-bold">{f.weekday}، {f.full}</p>
              <p className="mt-1 text-[clamp(1.1rem,1.8vw,1.5rem)] text-mocha">{e.timeText}</p>
              <div className="mt-8"><Countdown /></div>
            </div>
          ) : (
            <div className="mt-6">
              <p className="gold-text font-amiri text-[clamp(1.8rem,3.4vw,3rem)] font-bold">{e.timeText}</p>
              <p className="mt-3 font-amiri text-[clamp(1.2rem,2vw,1.8rem)] text-mocha">{e.pendingText}</p>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
