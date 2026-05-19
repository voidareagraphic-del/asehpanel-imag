"use client";
import { cn } from "@/lib/utils";
import { AsteriskMark } from "./AsteriskMark";
import { BRAND_COLORS, type BrandColor } from "@/lib/utils";
export function SectionLabel({ text, accent = "ice", className, showMark = true }: { text: string; accent?: BrandColor; className?: string; showMark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {showMark && <AsteriskMark size={14} />}
      <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: BRAND_COLORS[accent] }}>{text}</span>
    </div>
  );
}
