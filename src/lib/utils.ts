import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BRAND_COLORS = {
  green:  "#7AB648",
  blue:   "#2D4FA3",
  purple: "#8B5EA4",
  ice:    "#A8CCE0",
} as const;

export type BrandColor = keyof typeof BRAND_COLORS;

export const EASING = {
  cinematic: [0.16, 1, 0.3, 1] as const,
};

