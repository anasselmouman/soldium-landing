"use client";

import type { ReactNode } from "react";

type HeroTextSafeZoneProps = {
  children: ReactNode;
  variant: "desktop" | "mobile-top" | "mobile-bottom";
  className?: string;
  style?: React.CSSProperties;
};

const scrimByVariant: Record<HeroTextSafeZoneProps["variant"], string> = {
  desktop:
    "bg-gradient-to-l from-[#030508]/94 via-[#030508]/65 to-transparent",
  "mobile-top":
    "bg-gradient-to-b from-[#030508]/95 via-[#030508]/75 to-transparent",
  "mobile-bottom":
    "bg-gradient-to-t from-[#030508]/96 via-[#030508]/88 to-[#030508]/35",
};

export function HeroTextSafeZone({
  children,
  variant,
  className = "",
  style,
}: HeroTextSafeZoneProps) {
  return (
    <div className={`relative z-20 overflow-visible ${className}`} style={style}>
      <div
        className={`pointer-events-none absolute inset-0 -inset-x-8 -inset-y-8 ${scrimByVariant[variant]}`}
        aria-hidden
      />
      <div className="relative">{children}</div>
    </div>
  );
}
