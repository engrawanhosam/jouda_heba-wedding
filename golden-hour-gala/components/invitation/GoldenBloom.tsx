"use client";
import { motion } from "framer-motion";
const EASE = [0.22, 1, 0.36, 1] as const;
/** زهرة ذهبية تتفتح بتتابع البتلات، مع توهج ناعم. delay بالثواني. */
export default function GoldenBloom({ size = 140, delay = 0, id = "gb", glow = true, inView = false }: { size?: number | string; delay?: number; id?: string; glow?: boolean; inView?: boolean }) {
  const trig = inView ? { whileInView: "show" as const, viewport: { once: true, margin: "-10% 0px" } } : { animate: "show" as const };
  return (
    <motion.div initial="hide" {...trig} className="relative" style={{ width: size, height: size }}>
      {glow && <motion.span aria-hidden className="glow absolute inset-[-30%] rounded-full" style={{ background: "radial-gradient(circle, rgba(246,220,160,.75), rgba(246,220,160,0) 65%)" }} variants={{ hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1.6, delay } } }} />}
      <svg viewBox="-60 -60 120 120" width="100%" height="100%" className="relative" aria-hidden>
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F5E3B8" /><stop offset=".5" stopColor="#DCC39F" /><stop offset="1" stopColor="#B99A6D" /></linearGradient></defs>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i} transform={`rotate(${i * 45})`}>
            <motion.path d="M0 -8C9 -22 9 -42 0 -55C-9 -42 -9 -22 0 -8Z" fill={`url(#${id})`} stroke="#A8864F" strokeWidth=".6" style={{ originX: 0.5, originY: 1 }}
              variants={{ hide: { scale: 0.1, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 1.1, delay: delay + i * 0.11, ease: EASE } } }} />
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <motion.path key={i} d="M0 -9C4 -18 4 -28 0 -35C-4 -28 -4 -18 0 -9Z" fill="none" stroke="#FFF6DF" strokeOpacity=".85" strokeWidth=".8" transform={`rotate(${i * 45 + 22.5})`}
            variants={{ hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8, delay: delay + 0.9 + i * 0.05 } } }} />
        ))}
        <motion.g variants={{ hide: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.9, delay: delay + 0.6, ease: EASE } } }}>
          <circle r="11" fill="#FFFCF7" stroke="#B99A6D" strokeWidth="1.2" />
          <path d="M0 -8C1 -2 2 -1 8 0C2 1 1 2 0 8C-1 2 -2 1 -8 0C-2 -1 -1 -2 0 -8Z" fill="#B99A6D" />
        </motion.g>
      </svg>
    </motion.div>
  );
}
