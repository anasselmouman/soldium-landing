"use client";

import { useEffect, useState } from "react";

export type HeroBreakpoint = "desktop" | "mobile";

const LG_QUERY = "(min-width: 1024px)";

export function useHeroBreakpoint(): HeroBreakpoint | null {
  const [bp, setBp] = useState<HeroBreakpoint | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(LG_QUERY);
    const update = () => setBp(mq.matches ? "desktop" : "mobile");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return bp;
}
