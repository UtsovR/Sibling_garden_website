/**
 * Sibling Garden sticker & decoration library.
 * Hand-drawn-style SVG illustrations that make up the site's
 * cohesive kawaii visual language. Use sizes via className.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const NAVY = "#26344F";

type SvgProps = { className?: string };

export function Cloud({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden="true">
      <g>
        <path
          d="M28 60 C10 60 4 46 12 36 C6 24 18 12 30 18 C36 4 58 2 66 14 C80 6 98 14 96 28 C110 30 112 50 98 56 C94 62 84 62 80 58 C70 64 40 64 34 60 Z"
          fill="#FFFFFF" stroke={NAVY} strokeWidth="3" strokeLinejoin="round"
        />
        <circle cx="42" cy="40" r="2.6" fill={NAVY} />
        <circle cx="66" cy="40" r="2.6" fill={NAVY} />
        <path d="M48 46 Q54 51 60 46" fill="none" stroke={NAVY} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="30" cy="46" r="4" fill="#F5B8CF" opacity="0.7" />
        <circle cx="78" cy="46" r="4" fill="#F5B8CF" opacity="0.7" />
      </g>
    </svg>
  );
}

export function Rainbow({ className }: SvgProps) {
  const bands = ["#F5B8CF", "#FFE48A", "#BFE8CE", "#B9DFF5", "#DCCAF5"];
  return (
    <svg viewBox="0 0 120 66" className={className} aria-hidden="true">
      {bands.map((c, i) => (
        <path
          key={c}
          d={`M ${10 + i * 7} 60 A ${50 - i * 7} ${50 - i * 7} 0 0 1 ${110 - i * 7} 60`}
          fill="none" stroke={c} strokeWidth="7" strokeLinecap="round"
        />
      ))}
      <circle cx="18" cy="62" r="8" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.5" />
      <circle cx="102" cy="62" r="8" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.5" />
    </svg>
  );
}

export function Star({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M20 3 L24.5 14.5 L36 16 L27 23.5 L30 35 L20 28.5 L10 35 L13 23.5 L4 16 L15.5 14.5 Z"
        fill="#FFE48A" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round"
      />
      <circle cx="15" cy="19" r="1.6" fill={NAVY} />
      <circle cx="25" cy="19" r="1.6" fill={NAVY} />
      <path d="M17 23 Q20 25.5 23 23" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Flower({ className, color = "#F5B8CF" }: SvgProps & { color?: string }) {
  const petals = Array.from({ length: 6 });
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      {petals.map((_, i) => (
        <ellipse
          key={i} cx="30" cy="13" rx="8.5" ry="12"
          fill={color} stroke={NAVY} strokeWidth="2.5"
          transform={`rotate(${i * 60} 30 30)`}
        />
      ))}
      <circle cx="30" cy="30" r="8" fill="#FFE48A" stroke={NAVY} strokeWidth="2.5" />
      <circle cx="27" cy="28" r="1.4" fill={NAVY} />
      <circle cx="33" cy="28" r="1.4" fill={NAVY} />
      <path d="M27 32 Q30 34.5 33 32" fill="none" stroke={NAVY} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Butterfly({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 60 50" className={className} aria-hidden="true">
      <ellipse cx="30" cy="22" rx="2.6" ry="9" fill={NAVY} />
      <path d="M28 14 Q24 8 20 10 M32 14 Q36 8 40 10" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="16" cy="20" rx="12" ry="10" fill="#F5B8CF" stroke={NAVY} strokeWidth="2.5" transform="rotate(-25 16 20)" />
      <ellipse cx="44" cy="20" rx="12" ry="10" fill="#B9DFF5" stroke={NAVY} strokeWidth="2.5" transform="rotate(25 44 20)" />
      <ellipse cx="20" cy="34" rx="8" ry="6.5" fill="#DCCAF5" stroke={NAVY} strokeWidth="2.5" transform="rotate(-15 20 34)" />
      <ellipse cx="40" cy="34" rx="8" ry="6.5" fill="#DCCAF5" stroke={NAVY} strokeWidth="2.5" transform="rotate(15 40 34)" />
      <circle cx="14" cy="18" r="3.5" fill="#FFE48A" />
      <circle cx="46" cy="18" r="3.5" fill="#FFE48A" />
    </svg>
  );
}

export function Sun({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => (
        <rect
          key={i} x="32.5" y="2" width="5" height="10" rx="2.5"
          fill="#FFE48A" stroke={NAVY} strokeWidth="2"
          transform={`rotate(${i * 45} 35 35)`}
        />
      ))}
      <circle cx="35" cy="35" r="17" fill="#FFE48A" stroke={NAVY} strokeWidth="3" />
      <circle cx="29" cy="32" r="1.8" fill={NAVY} />
      <circle cx="41" cy="32" r="1.8" fill={NAVY} />
      <path d="M29 39 Q35 44 41 39" fill="none" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="26" cy="37" r="2.6" fill="#F5B8CF" opacity="0.8" />
      <circle cx="44" cy="37" r="2.6" fill="#F5B8CF" opacity="0.8" />
    </svg>
  );
}

export function Teddy({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden="true">
      <circle cx="20" cy="14" r="9" fill="#C98850" stroke={NAVY} strokeWidth="2.5" />
      <circle cx="50" cy="14" r="9" fill="#C98850" stroke={NAVY} strokeWidth="2.5" />
      <circle cx="20" cy="14" r="4.5" fill="#F0C9A0" />
      <circle cx="50" cy="14" r="4.5" fill="#F0C9A0" />
      <circle cx="35" cy="30" r="19" fill="#C98850" stroke={NAVY} strokeWidth="2.5" />
      <ellipse cx="35" cy="37" rx="10" ry="8" fill="#F0C9A0" />
      <circle cx="28" cy="26" r="2" fill={NAVY} />
      <circle cx="42" cy="26" r="2" fill={NAVY} />
      <ellipse cx="35" cy="33" rx="2.8" ry="2" fill={NAVY} />
      <path d="M35 35 Q35 39 31 39 M35 35 Q35 39 39 39" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="31" r="2.8" fill="#F5B8CF" opacity="0.85" />
      <circle cx="46" cy="31" r="2.8" fill="#F5B8CF" opacity="0.85" />
      <ellipse cx="22" cy="58" rx="9" ry="8" fill="#C98850" stroke={NAVY} strokeWidth="2.5" />
      <ellipse cx="48" cy="58" rx="9" ry="8" fill="#C98850" stroke={NAVY} strokeWidth="2.5" />
      <path d="M25 45 Q20 50 22 56 M45 45 Q50 50 48 56" fill="none" stroke={NAVY} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Blocks({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden="true">
      <rect x="6" y="30" width="26" height="26" rx="6" fill="#F5B8CF" stroke={NAVY} strokeWidth="2.5" />
      <rect x="38" y="38" width="26" height="26" rx="6" fill="#BFE8CE" stroke={NAVY} strokeWidth="2.5" />
      <rect x="22" y="6" width="26" height="26" rx="6" fill="#B9DFF5" stroke={NAVY} strokeWidth="2.5" />
      <text x="35" y="24" textAnchor="middle" fontSize="14" fontWeight="bold" fill={NAVY} fontFamily="Fredoka, sans-serif">A</text>
      <text x="19" y="49" textAnchor="middle" fontSize="14" fontWeight="bold" fill={NAVY} fontFamily="Fredoka, sans-serif">B</text>
      <text x="51" y="57" textAnchor="middle" fontSize="14" fontWeight="bold" fill={NAVY} fontFamily="Fredoka, sans-serif">C</text>
    </svg>
  );
}

export function Crayon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden="true">
      <g transform="rotate(35 35 35)">
        <rect x="26" y="8" width="18" height="42" rx="4" fill="#F5B8CF" stroke={NAVY} strokeWidth="2.5" />
        <path d="M26 8 L35 -2 L44 8 Z" fill="#F5B8CF" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M31 4 L35 -1 L39 4 Z" fill={NAVY} />
        <rect x="26" y="20" width="18" height="8" fill="#FFFFFF" opacity="0.6" />
        <rect x="26" y="50" width="18" height="14" rx="4" fill="#FFE48A" stroke={NAVY} strokeWidth="2.5" />
      </g>
      <path d="M8 62 Q14 56 20 60 T32 60" fill="none" stroke="#B9DFF5" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Kite({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden="true">
      <path d="M35 6 L58 30 L35 54 L12 30 Z" fill="#DCCAF5" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M35 6 L35 54 M12 30 L58 30" stroke={NAVY} strokeWidth="2" />
      <path d="M35 54 Q40 60 36 64 Q30 68 34 70" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeDasharray="3 4" />
      <path d="M14 30 Q10 34 14 38 M56 30 Q60 34 56 38" fill="#F5B8CF" stroke="#F5B8CF" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Train({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden="true">
      <rect x="10" y="28" width="30" height="22" rx="6" fill="#B9DFF5" stroke={NAVY} strokeWidth="2.5" />
      <rect x="40" y="38" width="22" height="12" rx="4" fill="#BFE8CE" stroke={NAVY} strokeWidth="2.5" />
      <rect x="16" y="16" width="10" height="12" rx="3" fill="#FFE48A" stroke={NAVY} strokeWidth="2.5" />
      <circle cx="20" cy="54" r="6" fill={NAVY} />
      <circle cx="34" cy="54" r="6" fill={NAVY} />
      <circle cx="52" cy="54" r="6" fill={NAVY} />
      <circle cx="20" cy="54" r="2" fill="#FFFFFF" />
      <circle cx="34" cy="54" r="2" fill="#FFFFFF" />
      <circle cx="52" cy="54" r="2" fill="#FFFFFF" />
      <circle cx="25" cy="38" r="4" fill="#FFFFFF" stroke={NAVY} strokeWidth="2" />
      <circle cx="12" cy="24" r="2.5" fill="#F5B8CF" opacity="0.9" />
      <circle cx="17" cy="17" r="3.5" fill="#F5B8CF" opacity="0.7" />
    </svg>
  );
}

export function Balloon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 60 70" className={className} aria-hidden="true">
      <ellipse cx="30" cy="24" rx="18" ry="21" fill="#F5B8CF" stroke={NAVY} strokeWidth="2.5" />
      <path d="M27 44 L33 44 L30 49 Z" fill="#F5B8CF" stroke={NAVY} strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 49 Q26 56 31 60 Q36 64 30 68" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" />
      <path d="M22 16 Q20 22 23 27" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function Book({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 70 60" className={className} aria-hidden="true">
      <path d="M35 14 Q22 6 8 10 L8 48 Q22 44 35 52 Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M35 14 Q48 6 62 10 L62 48 Q48 44 35 52 Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M35 14 L35 52" stroke={NAVY} strokeWidth="2.5" />
      <circle cx="20" cy="24" r="4" fill="#FFE48A" />
      <path d="M14 34 Q20 30 26 34" stroke="#BFE8CE" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M44 24 L56 24 M44 32 L56 32" stroke="#B9DFF5" strokeWidth="3" strokeLinecap="round" />
      <path d="M44 40 Q50 36 56 40" stroke="#F5B8CF" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export const STICKERS: Record<string, (p: SvgProps) => ReactNode> = {
  teddy: Teddy,
  blocks: Blocks,
  crayon: Crayon,
  kite: Kite,
  train: Train,
  balloon: Balloon,
  book: Book,
  butterfly: Butterfly,
  cloud: Cloud,
  star: Star,
  flower: Flower,
};

/* ---------- Reveal on scroll ---------- */

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className,
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Wavy section divider ---------- */

export function WavyDivider({
  className,
  fill = "#FFF0F5",
  flip = false,
}: SvgProps & { fill?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={cn("block h-8 w-full md:h-12", flip && "rotate-180", className)}
      aria-hidden="true"
    >
      <path
        d="M0 30 C 120 0 240 60 360 30 C 480 0 600 60 720 30 C 840 0 960 60 1080 30 C 1200 0 1320 60 1440 30 L1440 60 L0 60 Z"
        fill={fill}
      />
    </svg>
  );
}
