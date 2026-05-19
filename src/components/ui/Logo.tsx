"use client";
// src/components/ui/Logo.tsx — real logo image
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = { sm: 80, md: 110, lg: 140, xl: 180 };

export function Logo({ size = "md", className }: LogoProps) {
  const w = sizes[size];
  return (
    <div className={cn("flex-shrink-0", className)}>
      <Image
        src="/images/logo.png"
        alt="aseh panel"
        width={w}
        height={Math.round(w * 0.6)}
        className="object-contain"
        priority
      />
    </div>
  );
}

