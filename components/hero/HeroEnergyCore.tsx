"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useReducedMotion } from "./useReducedMotion";

type HeroEnergyCoreProps = {
  size?: "md" | "lg";
  className?: string;
};

export function HeroEnergyCore({ size = "lg", className = "" }: HeroEnergyCoreProps) {
  const reducedMotion = useReducedMotion();
  const dim =
    size === "lg"
      ? "h-32 w-32 sm:h-36 sm:w-36"
      : "h-[76px] w-[76px]";
  const logoDim =
    size === "lg"
      ? "h-[clamp(52px,5vw,68px)] w-[clamp(52px,5vw,68px)]"
      : "h-11 w-11";

  return (
    <motion.div
      className={`group relative flex cursor-default items-center justify-center ${dim} ${className}`}
      initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.35 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: reducedMotion ? 0 : 1.1,
        delay: reducedMotion ? 0 : 0.35,
        ease: [0.16, 1, 0.3, 1],
      }}
      aria-label="نواة طاقة صولديوم"
    >
      {!reducedMotion && (
        <motion.span
          className="pointer-events-none absolute inset-[-30%] rounded-full border border-cyan-300/25"
          animate={{ scale: [0.8, 1.35], opacity: [0.4, 0] }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            repeatDelay: 2.2,
            ease: "easeOut",
          }}
          aria-hidden
        />
      )}

      <div
        className="absolute inset-[-20%] rounded-full bg-cyan-400/12 blur-xl"
        aria-hidden
      />

      <div
        className="relative flex h-[72%] w-[72%] items-center justify-center overflow-hidden rounded-full border border-cyan-400/40 bg-cyan-950/70 shadow-[0_0_40px_rgba(34,211,238,0.35),inset_0_0_20px_rgba(34,211,238,0.1)]"
      >
        <Image
          src="/assets/logo.webp"
          alt=""
          width={64}
          height={64}
          className={`${logoDim} object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]`}
          aria-hidden
        />
      </div>
    </motion.div>
  );
}
