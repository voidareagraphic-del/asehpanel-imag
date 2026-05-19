"use client";
import { cn } from "@/lib/utils";
export function EngBadge({ label, className, size = "sm" }: { label: string; className?: string; size?: "xs"|"sm" }) {
  return (
    <span className={cn("inline-flex items-center border border-white/10 rounded-lg bg-[#1A1A1A]/60 font-mono font-medium text-[#8A9AAF] tracking-widest uppercase", size === "xs" ? "px-2.5 py-1 text-[0.6rem]" : "px-3 py-1.5 text-[0.68rem]", className)}>{label}</span>
  );
}
export function EngBadgeRow({ badges, className }: { badges: string[]; className?: string }) {
  return <div className={cn("flex flex-wrap gap-2", className)}>{badges.map((b) => <EngBadge key={b} label={b} />)}</div>;
}
