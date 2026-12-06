// مكتبة الرسوم النباتية والذهبية — هوية «الغروب الذهبي»: ياسمين، زهر المشمش، زيتون، أوكالبتوس
export const C = { ivory: "#F8F0E5", pearl: "#FFFCF7", champ: "#DCC39F", gold: "#B99A6D", caramel: "#C58C69", apricot: "#F2C6A0", coral: "#E39A82", blush: "#EBCFC6", sage: "#A8B19A", sageDeep: "#78856F", olive: "#6F7D52", mist: "#C6D8E6", navy: "#26364F", midnight: "#1B2638", charcoal: "#493E35" };
export const SETS = {
  ivory: { a: "#FFFDF8", b: "#EFE3D2", c: "#F0C98A" },  // ياسمين
  blush: { a: "#F6DAD3", b: "#E8B7AB", c: "#E39A82" },
  peach: { a: "#F9D5B0", b: "#EDB287", c: "#C58C69" },  // زهر المشمش
  rose: { a: "#EBAB93", b: "#D98A74", c: "#FBE3B0" },   // مرجاني
  mist: { a: "#C6D8E6", b: "#9FBBD1", c: "#F7DFA6" },   // نيجلا / لا تنسني
} as const;
export type SetName = keyof typeof SETS;

/** زهرة بخمس بتلات مشقوقة وأسدية (تختلف عن الوردة المتعددة الطبقات) */
export function BloomG({ x, y, r, set = "ivory", rot = 0 }: { x: number; y: number; r: number; set?: SetName; rot?: number }) {
  const s = SETS[set];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 20})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`rotate(${i * 72})`}>
          <path d="M0 -4C-9 -8 -12 -21 -4.5 -26C-2.5 -24.2 2.5 -24.2 4.5 -26C12 -21 9 -8 0 -4Z" fill={s.a} stroke={s.b} strokeWidth=".9" />
          <path d="M0 -6V-19" stroke={s.b} strokeWidth=".7" strokeLinecap="round" opacity=".8" />
        </g>
      ))}
      <circle r="6.5" fill={s.b} opacity=".55" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={Math.cos((i * Math.PI) / 4) * 6.5} cy={Math.sin((i * Math.PI) / 4) * 6.5} r="1.3" fill={s.c} />)}
      <circle r="3.4" fill={s.c} /><circle r="1.2" cx="-1" cy="-1" fill="#fff" opacity=".7" />
    </g>
  );
}
export function BloomSvg({ size = 60, set = "ivory", className = "" }: { size?: number; set?: SetName; className?: string }) {
  return <svg aria-hidden width={size} height={size} viewBox="-26 -26 52 52" className={className}><BloomG x={0} y={0} r={20} set={set} /></svg>;
}
/** ورقة زيتون رمحية */
export function LeafG({ x, y, rot = 0, s = 1, fill = C.sage }: { x: number; y: number; rot?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0C10-6 28-6 42 0C28 6 10 6 0 0z" fill={fill} /><path d="M2 0H38" stroke="#fff" strokeOpacity=".45" strokeWidth="1" />
    </g>
  );
}
/** ورقة أوكالبتوس مستديرة */
export function RoundLeafG({ x, y, rot = 0, s = 1, fill = "#A9BDB0" }: { x: number; y: number; rot?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="9" cy="0" rx="9" ry="7.5" fill={fill} /><path d="M1 0H16" stroke="#fff" strokeOpacity=".4" strokeWidth=".8" />
    </g>
  );
}
/** باقة زاوية: فرع زيتون + أوكالبتوس + ياسمين وزهر مشمش (تُثبَّت أسفل اليسار وتُقلب بالـ CSS) */
export function Bouquet({ className = "", animate = true }: { className?: string; animate?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 260 320" className={className}>
      <g className={animate ? "sway-slow" : undefined}>
        <path d="M10 320C46 250 80 190 140 112" stroke={C.olive} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M10 320C74 284 134 256 228 214" stroke="#8FA394" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M10 320C20 244 30 176 58 92" stroke={C.olive} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        {[[40, 276, -62, 1], [56, 252, -20, 1], [70, 228, -64, 0.95], [86, 204, -24, 0.95], [102, 178, -66, 0.9], [118, 154, -26, 0.85], [134, 128, -62, 0.8], [26, 226, -110, 0.9], [36, 186, -70, 0.85], [44, 150, -112, 0.8]].map(([x, y, r, s], i) => <LeafG key={i} x={x} y={y} rot={r} s={s} fill={i % 2 ? "#9AA77C" : "#7F8E5E"} />)}
        {[[62, 300, -20], [88, 286, -14], [116, 272, -12], [146, 258, -14], [178, 244, -14], [206, 228, -16]].map(([x, y, r], i) => <RoundLeafG key={i} x={x} y={y} rot={r} s={1 + (i % 2) * 0.1} fill={i % 2 ? "#A9BDB0" : "#97AE9F"} />)}
        <BloomG x={100} y={172} r={28} set="ivory" />
        <BloomG x={166} y={236} r={23} set="peach" rot={18} />
        <BloomG x={52} y={118} r={19} set="blush" rot={8} />
        <BloomG x={152} y={128} r={16} set="mist" rot={30} />
        <BloomG x={216} y={214} r={14} set="ivory" rot={12} />
        <BloomG x={26} y={238} r={13} set="peach" />
        {[[122, 148], [136, 134], [112, 160], [78, 204]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="4.4" ry="5.8" fill="#4F5B3B" transform={`rotate(${20 + i * 10} ${x} ${y})`} />)}
        {[[196, 268], [88, 84], [24, 196]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" fill="#F4E7C8" stroke={C.champ} strokeWidth="1" />)}
      </g>
    </svg>
  );
}
/** زهرة ذهبية هندسية بثماني بتلات ونجمة في المركز */
export function GoldFlower({ size = 120, id = "gf", className = "" }: { size?: number; id?: string; className?: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="-60 -60 120 120" className={className}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F5E3B8" /><stop offset=".5" stopColor="#DCC39F" /><stop offset="1" stopColor="#B99A6D" /></linearGradient></defs>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -8C9 -22 9 -42 0 -55C-9 -42 -9 -22 0 -8Z" fill={`url(#${id})`} stroke="#A8864F" strokeWidth=".6" transform={`rotate(${i * 45})`} />)}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -9C4 -18 4 -28 0 -35C-4 -28 -4 -18 0 -9Z" fill="none" stroke="#FFF6DF" strokeOpacity=".8" strokeWidth=".8" transform={`rotate(${i * 45 + 22.5})`} />)}
      <circle r="11" fill="#FFFCF7" stroke="#B99A6D" strokeWidth="1.2" />
      <path d="M0 -8C1 -2 2 -1 8 0C2 1 1 2 0 8C-1 2 -2 1 -8 0C-2 -1 -1 -2 0 -8Z" fill="#B99A6D" />
    </svg>
  );
}
export function Glint({ className = "", size = 14, delay = "0s", dur = "3s", color = "#F3DFA8" }: { className?: string; size?: number; delay?: string; dur?: string; color?: string }) {
  return <svg aria-hidden viewBox="0 0 20 20" width={size} height={size} className={`twinkle pointer-events-none absolute ${className}`} style={{ ["--delay" as string]: delay, ["--dur" as string]: dur } as React.CSSProperties}><path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill={color} /></svg>;
}
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="hairline w-14 md:w-32" /><GoldFlower size={34} id="orn" /><span className="hairline w-14 md:w-32" />
    </div>
  );
}
