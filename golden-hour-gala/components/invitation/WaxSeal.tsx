"use client";
import { motion } from "framer-motion";
import Monogram from "./Monogram";

export default function WaxSeal({ size = 92, pressed = false, onPress, interactive = true }: { size?: number; pressed?: boolean; onPress?: () => void; interactive?: boolean }) {
  const body = (
    <motion.div
      animate={pressed ? { scale: [1, 0.88, 1.06, 1], opacity: [1, 1, 1, 0] } : { scale: 1, opacity: 1 }}
      transition={pressed ? { duration: 0.7, times: [0, 0.25, 0.55, 1], ease: [0.22, 1, 0.36, 1] } : { duration: 0.4 }}
      style={{ width: size, height: size, position: "relative" }}
    >
      <motion.span aria-hidden className="absolute inset-[-14px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(217,178,106,.9) 0%, rgba(217,178,106,0) 68%)" }}
        animate={pressed ? { opacity: [0, 1, 0.6] } : { opacity: [0.25, 0.6, 0.25] }}
        transition={pressed ? { duration: 0.8 } : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }} />
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden className="absolute inset-0 drop-shadow-[0_6px_8px_rgba(20,14,4,0.45)]">
        <defs>
          <radialGradient id="wax" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#F6E2AE" /><stop offset="55%" stopColor="#C9A66B" /><stop offset="100%" stopColor="#8A6A33" />
          </radialGradient>
        </defs>
        <path d="M50 3c9 0 13 6 21 7s17 5 18 14 7 14 4 22-1 15-7 21-8 14-17 15-13 9-19 9-13-5-20-8-14-5-17-14-8-13-5-21 0-15 6-21 7-14 16-16S41 3 50 3z" fill="url(#wax)" />
        <circle cx="50" cy="50" r="33" fill="none" stroke="#6E5224" strokeOpacity=".6" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#FFF1CC" strokeOpacity=".7" strokeWidth="0.8" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: 0.95 }}><Monogram size={size * 0.62} tone="dark" /></div>
    </motion.div>
  );
  if (!interactive) return body;
  return (
    <button type="button" onClick={onPress} aria-label="فتح الدعوة بالضغط على الختم" className="block rounded-full transition-transform active:scale-95 focus-visible:outline-offset-8" disabled={pressed}>
      {body}
    </button>
  );
}
