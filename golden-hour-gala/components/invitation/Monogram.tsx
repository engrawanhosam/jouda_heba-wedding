import { invitation } from "@/data/invitation";
/** رمز العروسين: حلقتان متداخلتان تحمل كل منهما حرفاً. */
export default function Monogram({ size = 120, tone = "gold", className = "" }: { size?: number; tone?: "gold" | "emboss" | "light" | "dark"; className?: string }) {
  const c = tone === "light" ? "#F3E4D0" : tone === "dark" ? "#26364F" : "#2A3C57";
  const c2 = tone === "light" ? "#E6C8A8" : tone === "dark" ? "#4A3A1C" : "#C9A66B";
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} role="img" aria-label={`رمز ${invitation.groom.name} و${invitation.bride.name}`}>
      <circle cx="60" cy="60" r="55" fill="none" stroke={c2} strokeWidth="0.9" />
      <circle cx="60" cy="60" r="51" fill="none" stroke={c} strokeWidth="1.3" strokeDasharray="1 3.2" strokeLinecap="round" />
      <circle cx="46" cy="62" r="24" fill="none" stroke={c} strokeWidth="1.5" />
      <circle cx="74" cy="62" r="24" fill="none" stroke={c2} strokeWidth="1.5" />
      <text x="40" y="78" textAnchor="middle" fontSize="46" fontFamily="var(--font-cormorant), serif" fontWeight="500" fill={c}>{invitation.groom.initial}</text>
      <text x="80" y="78" textAnchor="middle" fontSize="46" fontFamily="var(--font-cormorant), serif" fontWeight="500" fill={c2}>{invitation.bride.initial}</text>
      <path d="M60 41c-5-5-9-8-9-12a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 4-4 7-9 12z" fill={c} />
      <path d="M46 98c8 5 20 5 28 0" fill="none" stroke={c} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
