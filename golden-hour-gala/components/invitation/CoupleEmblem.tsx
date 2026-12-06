import { invitation } from "@/data/invitation";
import { LeafG, C } from "./Botany";
/** شعار العروسين: زهرة ذهبية بثماني بتلات، ورقتان نباتيتان، والحرفان ج — ه */
export default function CoupleEmblem({ size = 140, id = "em", tone = "gold", letters = true, className = "" }: { size?: number; id?: string; tone?: "gold" | "light"; letters?: boolean; className?: string }) {
  const ink = tone === "light" ? "#F3E2BE" : "#9C7B47";
  return (
    <svg width={size} height={size * (letters ? 1.1 : 0.78)} viewBox={letters ? "0 0 200 220" : "0 0 200 156"} className={className} role="img" aria-label={`شعار ${invitation.groom.name} و${invitation.bride.name}`}>
      <g transform="translate(40 18)"><GoldFlowerInline id={id} /></g>
      <LeafG x={100} y={150} rot={-160} s={1.1} fill={tone === "light" ? "#B7BFA9" : C.sage} />
      <LeafG x={100} y={150} rot={-20} s={1.1} fill={tone === "light" ? "#B7BFA9" : C.sage} />
      {letters && (
        <g fontFamily="var(--font-cormorant), serif" fontWeight="500" fontSize="40" fill={ink} textAnchor="middle">
          <text x="140" y="205">{invitation.groom.initial}</text>
          <text x="60" y="205">{invitation.bride.initial}</text>
          <path d="M100 190l5 8-5 8-5-8z" fill={ink} />
        </g>
      )}
    </svg>
  );
}
function GoldFlowerInline({ id }: { id: string }) {
  return (
    <svg width="120" height="120" viewBox="-60 -60 120 120" x="0" y="0">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F5E3B8" /><stop offset=".5" stopColor="#DCC39F" /><stop offset="1" stopColor="#B99A6D" /></linearGradient></defs>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -8C9 -22 9 -42 0 -55C-9 -42 -9 -22 0 -8Z" fill={`url(#${id})`} stroke="#A8864F" strokeWidth=".6" transform={`rotate(${i * 45})`} />)}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -9C4 -18 4 -28 0 -35C-4 -28 -4 -18 0 -9Z" fill="none" stroke="#FFF6DF" strokeOpacity=".8" strokeWidth=".8" transform={`rotate(${i * 45 + 22.5})`} />)}
      <circle r="11" fill="#FFFCF7" stroke="#B99A6D" strokeWidth="1.2" />
      <path d="M0 -8C1 -2 2 -1 8 0C2 1 1 2 0 8C-1 2 -2 1 -8 0C-2 -1 -1 -2 0 -8Z" fill="#B99A6D" />
    </svg>
  );
}
