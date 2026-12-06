"use client";
import { useEffect, useRef } from "react";

const P = [
  { l: 4, d: 24, de: 0, s: 1.1, v: "A", c: 0 }, { l: 12, d: 30, de: -9, s: 0.8, v: "B", c: 1, m: true }, { l: 21, d: 26, de: -15, s: 1, v: "C", c: 2 },
  { l: 30, d: 34, de: -4, s: 0.75, v: "A", c: 3, m: true }, { l: 39, d: 28, de: -20, s: 1.2, v: "B", c: 0 }, { l: 48, d: 32, de: -11, s: 0.9, v: "C", c: 1, m: true },
  { l: 57, d: 25, de: -7, s: 1, v: "A", c: 2 }, { l: 66, d: 36, de: -25, s: 0.8, v: "B", c: 3, m: true }, { l: 74, d: 27, de: -13, s: 1.1, v: "C", c: 0 },
  { l: 82, d: 31, de: -2, s: 0.85, v: "A", c: 1, m: true }, { l: 90, d: 29, de: -18, s: 1, v: "B", c: 2 }, { l: 96, d: 35, de: -22, s: 0.7, v: "C", c: 3, m: true },
  { l: 17, d: 38, de: -30, s: 0.9, v: "A", c: 2, m: true }, { l: 62, d: 33, de: -28, s: 0.95, v: "C", c: 0, m: true },
];
const FILL = [
  "radial-gradient(circle at 30% 30%, #fff, #FFFCF7 55%, #F0E0CF)", "radial-gradient(circle at 30% 30%, #FFF6EA, #F7D5B3 60%, #EDB98E)",
  "radial-gradient(circle at 30% 30%, #FFEFD9, #F2C6A0 62%, #E3A47E)", "radial-gradient(circle at 30% 30%, #fff, #F6E8D6 60%, #E8D2B4)",
];
export function PetalField({ count = 14, opacity = 1 }: { count?: number; opacity?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity }}>
      {P.slice(0, count).map((p, i) => (
        <span key={i} className={`petal petal-${p.v} ${p.m ? "hidden md:block" : ""}`}
          style={{ left: `${p.l}%`, background: FILL[p.c], ["--dur" as string]: `${p.d}s`, ["--delay" as string]: `${p.de}s`, ["--s" as string]: p.s, ["--o" as string]: 0.55 + (i % 4) * 0.1 } as React.CSSProperties} />
      ))}
    </div>
  );
}
const D = [[8, 70, 6], [18, 30, 8], [27, 82, 5.5], [36, 55, 7], [46, 20, 6.5], [55, 75, 9], [64, 40, 5], [73, 88, 7.5], [82, 25, 6], [91, 60, 8.5], [14, 50, 9.5], [88, 12, 7]];
export function Dust({ count = 12 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {D.slice(0, count).map(([l, t, d], i) => <span key={i} className={`dust ${i % 2 ? "hidden md:block" : ""}`} style={{ left: `${l}%`, top: `${t}%`, ["--dur" as string]: `${d}s`, ["--delay" as string]: `${-i * 1.3}s` } as React.CSSProperties} />)}
    </div>
  );
}
const B = [[6, 18, 160, 14], [78, 8, 220, 18], [30, 62, 180, 16], [88, 64, 260, 20], [52, 30, 120, 12], [14, 84, 200, 17]];
export function Bokeh({ tone = 1 }: { tone?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity: tone }}>
      {B.map(([l, t, s, d], i) => <span key={i} className={`bokeh ${i > 3 ? "hidden md:block" : ""}`} style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, ["--dur" as string]: `${d}s`, ["--delay" as string]: `${-i * 3}s` } as React.CSSProperties} />)}
    </div>
  );
}

/** خلفية حية ثابتة خلف المحتوى: تدرج دافئ + إضاءة + غبار ذهبي، مع Parallax خفيف للماوس على الحواسيب */
export function Backdrop() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 30, y = (e.clientY / window.innerHeight - 0.5) * 20;
        if (ref.current) ref.current.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div aria-hidden className="fixed inset-0 z-0 overflow-hidden" style={{ background: "radial-gradient(90% 60% at 80% 0%, #FBE6CF 0%, transparent 60%), radial-gradient(80% 60% at 0% 100%, #F4DCCB 0%, transparent 60%), linear-gradient(180deg,#F8F0E5,#F6E9DA 55%,#F8F0E5)" }}>
      <div ref={ref} className="absolute -inset-10 transition-transform duration-500 ease-out"><Bokeh tone={0.7} /><Dust /></div>
    </div>
  );
}
/** بتلات فوق المحتوى (خفيفة وبعيدة عن التفاعل). calm = تهدأ تدريجياً عند الختام */
export function PetalOverlay({ calm = false }: { calm?: boolean }) {
  return <div aria-hidden className="pointer-events-none fixed inset-0 z-[6] transition-opacity duration-[2500ms]" style={{ opacity: calm ? 0.12 : 0.9 }}><PetalField count={10} /></div>;
}
