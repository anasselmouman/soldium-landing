"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { GlowBackdrop } from "./GlowBackdrop";

type SectionGlowProps = {
  variant?: "hero" | "section" | "cta";
};

export function SectionGlow({ variant = "section" }: SectionGlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.5, 1, 1, 0.5]);

  if (reducedMotion) {
    return <GlowBackdrop variant={variant} />;
  }

  return (
    <motion.div ref={ref} className="absolute inset-0" style={{ y, opacity }}>
      <GlowBackdrop variant={variant} />
    </motion.div>
  );
}
