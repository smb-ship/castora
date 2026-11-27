"use client";
import { useState } from "react";
const PALETTES = [
  ["#1B1B1B", "#CFC6B4"], ["#2A2A2A", "#E2DBCB"], ["#14110F", "#B9AE9A"], ["#232323", "#D8D0BF"],
  ["#0E0E0E", "#BDB3A0"], ["#312E2A", "#E8E1D2"], ["#1A1D1C", "#C7BFAE"], ["#262220", "#DCD4C3"],
];
export default function Portrait({ tone = 0, label, variant = 0, src, className = "" }: { tone?: number; label: string; variant?: number; src?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const [bg, fg] = PALETTES[tone % PALETTES.length];
  const cx = [200, 160, 240][variant % 3];
  if (src && !failed) return <img src={src} alt={label} loading="lazy" onError={() => setFailed(true)} className={`h-full w-full object-cover ${className}`} />;
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Placeholder portrait of ${label}`} className={`h-full w-full ${className}`}>
      <rect width="400" height="500" fill={bg} />
      <rect x={variant === 1 ? 0 : 230} y="0" width="170" height="500" fill={fg} opacity="0.07" />
      <circle cx={cx} cy="200" r="62" fill={fg} opacity="0.9" />
      <path d={`M${cx - 150} 500 C${cx - 150} 340 ${cx - 70} 290 ${cx} 290 C${cx + 70} 290 ${cx + 150} 340 ${cx + 150} 500 Z`} fill={fg} opacity="0.75" />
      <text x="20" y="480" fill={fg} opacity="0.5" fontSize="11" letterSpacing="3" fontFamily="sans-serif">PLACEHOLDER</text>
    </svg>
  );
}
