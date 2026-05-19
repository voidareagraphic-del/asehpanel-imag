"use client";
import { BRAND_COLORS } from "@/lib/utils";
export function AsteriskMark({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ flexShrink: 0 }}>
      <rect x="8" y="42" width="84" height="16" rx="8" fill={BRAND_COLORS.ice} opacity="0.95" />
      <rect x="8" y="42" width="84" height="16" rx="8" fill={BRAND_COLORS.green} transform="rotate(60 50 50)" opacity="0.95" />
      <rect x="8" y="42" width="84" height="16" rx="8" fill={BRAND_COLORS.purple} transform="rotate(-60 50 50)" opacity="0.95" />
      <polygon points="50,36 61,55 39,55" fill={BRAND_COLORS.blue} opacity="0.98" />
    </svg>
  );
}
export function AsteriskMarkGhost({ size = 400, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`pointer-events-none select-none absolute ${className}`} style={{ width: size, height: size, opacity: 0.04 }}>
      <AsteriskMark size={size} />
    </div>
  );
}
