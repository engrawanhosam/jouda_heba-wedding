// زينة الأقسام: إكليل، باقات الزوايا، حمام، فواصل موجية، قماش، لآلئ
import { BloomG, BloomSvg, LeafG, RoundLeafG, Bouquet, C } from "./Botany";

export const P = { pink: "#EBCFC6", rose: "#C98C73", berry: "#2A3C57", peach: "#F2C6A0", sun: "#DCC39F", sage: "#A8B19A", sageDeep: "#78856F", lav: "#B9CCDC", cream: "#FBF1E2" };
export { BloomSvg as Bloom };

function Tile() {
  return (
    <svg aria-hidden viewBox="0 0 400 100" className="h-14 w-auto shrink-0 md:h-24">
      <path d="M0 50C50 20 100 20 150 50S250 80 300 50S350 20 400 50" fill="none" stroke={C.olive} strokeWidth="3" strokeLinecap="round" />
      {[[26, 42, -40], [58, 24, 20], [112, 28, 30], [176, 62, -20], [208, 76, 150], [262, 70, 160], [336, 30, 20], [378, 44, -30]].map(([x, y, r], i) => <LeafG key={i} x={x} y={y} rot={r} s={0.8} fill={i % 2 ? "#9AA77C" : "#7F8E5E"} />)}
      {[[90, 24, 10], [190, 56, -10], [288, 56, 10]].map(([x, y, r], i) => <RoundLeafG key={i} x={x} y={y} rot={r} s={0.9} />)}
      <BloomG x={75} y={32} r={15} set="ivory" />
      <BloomG x={150} y={50} r={19} set="peach" />
      <BloomG x={225} y={68} r={15} set="mist" />
      <BloomG x={300} y={50} r={19} set="blush" />
      <BloomG x={355} y={32} r={11} set="ivory" />
      {[[110, 52], [260, 40], [20, 62], [385, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" fill="#F4E7C8" stroke={C.champ} strokeWidth="1" />)}
      {[[40, 20], [330, 70], [185, 30]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 6}l2 4 4 2-4 2-2 4-2-4-4-2 4-2z`} fill="#DCC39F" />)}
    </svg>
  );
}
export function GarlandRow({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`sway pointer-events-none flex w-full justify-center overflow-hidden ${className}`}>{[0, 1, 2, 3, 4].map((i) => <Tile key={i} />)}</div>;
}
export function Corner({ pos, className = "w-24 md:w-52" }: { pos: "tl" | "tr" | "bl" | "br"; className?: string }) {
  const place = { bl: "bottom-0 left-0", br: "bottom-0 right-0", tl: "top-0 left-0", tr: "top-0 right-0" }[pos];
  const flip = { bl: "none", br: "scaleX(-1)", tl: "scaleY(-1)", tr: "scale(-1,-1)" }[pos];
  return <div aria-hidden className={`pointer-events-none absolute z-0 ${place} ${className}`} style={{ transform: flip }}><Bouquet className="block h-auto w-full" animate /></div>;
}
/** حمامة سلام تحلّق ببطء */
export function Dove({ className = "", dur = "8s", delay = "0s", tone = "#FFFDF8" }: { className?: string; dur?: string; delay?: string; tone?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 90 56" className={`butterfly pointer-events-none absolute ${className}`} style={{ ["--dur" as string]: dur, ["--delay" as string]: delay } as React.CSSProperties}>
      <path d="M8 36C22 26 42 28 54 35C62 39 72 35 78 27C76 40 66 48 52 48C34 50 18 46 8 36z" fill={tone} stroke="#D8C7AE" strokeWidth="1" />
      <path d="M8 36L0 40L10 42z" fill={tone} stroke="#D8C7AE" strokeWidth="1" />
      <circle cx="73" cy="26" r="5.5" fill={tone} stroke="#D8C7AE" strokeWidth="1" /><circle cx="75" cy="25" r="1.2" fill="#3A3F4A" /><path d="M78 26l7 2-7 2z" fill="#E7B777" />
      <g className="dove-wing"><path d="M34 34C28 14 44 3 62 4C52 12 50 24 50 36z" fill={tone} stroke="#D8C7AE" strokeWidth="1" /><path d="M42 30C40 20 46 12 54 9" fill="none" stroke="#E3D6C2" strokeWidth="1" /></g>
    </svg>
  );
}
export function Heart({ size = 18, color = "#C98C73", className = "" }: { size?: number; color?: string; className?: string }) {
  return <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" className={className}><path d="M12 21C5 15 2 11.5 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3.500-3 7-10 13z" fill={color} /></svg>;
}
export function Rings({ size = 90, className = "" }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 100 100" className={className}>
      <circle cx="38" cy="58" r="22" fill="none" stroke="#C9A66B" strokeWidth="5" /><circle cx="62" cy="58" r="22" fill="none" stroke="#DCC39F" strokeWidth="5" />
      <path d="M50 20l5 8-5 8-5-8z" fill="#fff" stroke="#2A3C57" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
export function Sparkle({ className = "", size = 16, color = "#F3DFA8", delay = "0s" }: { className?: string; size?: number; color?: string; delay?: string }) {
  return <svg aria-hidden viewBox="0 0 20 20" width={size} height={size} className={`pointer-events-none absolute ${className}`} style={{ animation: `twinkle 2.6s ease-in-out ${delay} infinite` }}><path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill={color} /></svg>;
}
export function Wave({ color, className = "" }: { color: string; className?: string }) {
  return <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-8 w-full md:h-16 ${className}`}><path d="M0 40C180 0 360 80 540 40S900 0 1080 40S1300 70 1440 30V80H0z" fill={color} /></svg>;
}
/** قماش حريري بلون الشامبين */
export function Silk({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`silk-anim pointer-events-none overflow-hidden ${className}`} style={{ transformOrigin: "100% 0", animation: "silk-sway 9s ease-in-out infinite" }}>
      <svg viewBox="0 0 220 300" className="block h-full w-full">
        <defs>
          <linearGradient id="silkA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF8EA" /><stop offset=".45" stopColor="#E8D3AE" /><stop offset="1" stopColor="#C9A66B" /></linearGradient>
          <linearGradient id="silkB" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF2DA" /><stop offset=".6" stopColor="#DCC39F" /><stop offset="1" stopColor="#C9A66B" stopOpacity="0" /></linearGradient>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".7" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id="m"><rect width="220" height="300" fill="url(#fade)" /></mask>
        </defs>
        <g mask="url(#m)">
          <path d="M220 0H20c30 40 10 90 40 130s-5 90 30 130c20 18 60 25 130 40z" fill="url(#silkA)" />
          <path d="M220 0H90c22 50 0 95 28 140s2 80 40 120c14 14 38 24 62 34z" fill="url(#silkB)" />
          <path d="M220 0H140c14 56-6 100 16 150s0 70 28 110" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
export function PearlStrand({ className = "", count = 7 }: { className?: string; count?: number }) {
  return (
    <div aria-hidden className={`flex items-center gap-2 ${className}`}>
      {Array.from({ length: count }).map((_, i) => <span key={i} className="pearl pearl-anim block" style={{ width: 6 + (i % 3) * 2, height: 6 + (i % 3) * 2, animation: `pearl-twinkle ${4 + (i % 3)}s ease-in-out ${i * 0.45}s infinite` }} />)}
    </div>
  );
}
