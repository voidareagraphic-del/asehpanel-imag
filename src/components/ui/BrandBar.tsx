"use client";
import { cn } from "@/lib/utils";
export function BrandBar({ className, height = 3, width = "160px" }: { className?: string; height?: number; width?: string }) {
  return <div className={cn("brand-bar rounded-full", className)} style={{ height, width }} />;
}
export function BrandBarFull({ className, height = 4 }: { className?: string; height?: number }) {
  return <div className={cn("brand-bar w-full", className)} style={{ height }} />;
}
