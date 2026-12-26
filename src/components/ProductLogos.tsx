// The products' own marks, copied from their repos so this site shows the
// same icon people see on each product:
// - Acquis: capybarist/acquis packages/web/app/brandmark.tsx (+ public/icon.png tile)
// - Tribu: capybarist/pawfy src/components/Logo.tsx (PawMark, + src/app/icon.svg tile)
// - Yokufy: capybarist/tipify, the "Tres Yokus" icon (yokufy-icono.svg in the logo kit)
// - HIVE: capybarist/hive docs/assets/HiveLogo.png (hexagons cropped)
// - Reagent Lab: capybarist/reagentlab apps/web/src/app/layout.tsx (Flask)
// - Coupley: capybarist/coupley src/app/icon.svg (two hearts; also public/coupley/icon.svg)
// - Capybara Game Labs: components/GamesMark.tsx (the sub-brand's own tile)
import { GamesMark } from "@/components/GamesMark";

export function AcquisMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <polygon points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
        fill="rgba(139,92,246,.14)" stroke="#8b5cf6" strokeWidth="3.5" strokeLinejoin="round" />
      <text x="32" y="30.5" textAnchor="middle" dominantBaseline="central"
        fontFamily="Georgia, serif" fontWeight="700" fontSize="34" fill="#c4b5fd">§</text>
    </svg>
  );
}

export function TribuPaw({ className, color = "#fff" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <g fill={color}>
        <ellipse cx="14.5" cy="25" rx="4.6" ry="6" transform="rotate(-22 14.5 25)" />
        <ellipse cx="25.5" cy="15.5" rx="4.6" ry="6.2" transform="rotate(-8 25.5 15.5)" />
        <ellipse cx="38.5" cy="15.5" rx="4.6" ry="6.2" transform="rotate(8 38.5 15.5)" />
        <ellipse cx="49.5" cy="25" rx="4.6" ry="6" transform="rotate(22 49.5 25)" />
      </g>
      <path d="M19.5 39Q32 55 44.5 39" fill="none" stroke={color} strokeWidth="7.5" strokeLinecap="round" />
    </svg>
  );
}

export function YokufyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M27 25 74 77M73 25 52 49" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <path fill="#A5F3FC" d="M50 10.5Q51.19 17.81 58.5 19Q51.19 20.19 50 27.5Q48.81 20.19 41.5 19Q48.81 17.81 50 10.5Z" />
      <path fill="#FCD34D" d="M30 63.5Q30.91 69.09 36.5 70Q30.91 70.91 30 76.5Q29.09 70.91 23.5 70Q29.09 69.09 30 63.5Z" />
      <path fill="#E2E4EC" d="M80 53Q80.7 57.3 85 58Q80.7 58.7 80 63Q79.3 58.7 75 58Q79.3 57.3 80 53Z" />
    </svg>
  );
}

export function ReagentFlask({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M9 3h6M10 3v6.2L4.6 18.4A1.7 1.7 0 0 0 6.1 21h11.8a1.7 1.7 0 0 0 1.5-2.6L14 9.2V3"
        stroke="#1d1d1b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.2 15h9.6" stroke="#2f5d50" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** A product's app-style tile: its real mark on its own background. */
export function ProductTile({ slug, className = "w-12 h-12 rounded-2xl" }: { slug: string; className?: string }) {
  const base = `${className} shrink-0 flex items-center justify-center overflow-hidden`;
  switch (slug) {
    case "acquis":
      return <span className={`${base} bg-[#070a12]`} aria-hidden><AcquisMark className="w-[72%] h-[72%]" /></span>;
    case "tribu":
      return <span className={`${base} bg-[#fb6220]`} aria-hidden><TribuPaw className="w-[70%] h-[70%]" /></span>;
    case "yokufy":
      return <span className={`${base} bg-[#5b2bff]`} aria-hidden><YokufyMark className="w-full h-full" /></span>;
    case "hive":
      return (
        <span className={`${base} bg-white border border-[var(--border)]`} aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/hive-mark.png" alt="" className="w-[88%] h-[88%] object-contain" />
        </span>
      );
    case "reagentlab":
      return <span className={`${base} bg-[#faf8f3] border border-[var(--border)]`} aria-hidden><ReagentFlask className="w-[62%] h-[62%]" /></span>;
    case "coupley":
      return (
        <span className={`${base} bg-[#fff0f4] border border-[var(--border)]`} aria-hidden>
          <svg viewBox="0 0 64 64" className="w-[86%] h-[86%]">
            <path d="M24 54C12 45 4 37 4 26.5 4 19 9.6 13 17 13c4.3 0 7.6 2 9.5 5 1.9-3 5.2-5 9.5-5 7.4 0 13 6 13 13.5C49 37 41 45 29 54l-2.5 1.8z" fill="#fb8fab" />
            <path d="M38 56c-10-7.5-17-14.4-17-23.4C21 26 25.8 21 32 21c3.6 0 6.4 1.7 8 4.2 1.6-2.5 4.4-4.2 8-4.2 6.2 0 11 5 11 11.6 0 9-7 15.9-17 23.4l-2 1.5z" fill="#e5487a" />
          </svg>
        </span>
      );
    case "games":
      return <span className={base} aria-hidden><GamesMark className="w-full h-full" /></span>;
    default:
      return <span className={`${base} bg-[var(--bg-muted)]`} aria-hidden />;
  }
}
