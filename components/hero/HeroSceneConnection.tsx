"use client";

import { motion } from "framer-motion";
import {
  beamPathFromAnchors,
  type SceneAnchor,
  type SceneVariant,
} from "./heroSceneConfig";
import { useReducedMotion } from "./useReducedMotion";

type HeroSceneConnectionProps = {
  variant: SceneVariant;
  finger: SceneAnchor;
  core: SceneAnchor;
};

export function HeroSceneConnection({
  variant,
  finger,
  core,
}: HeroSceneConnectionProps) {
  const reducedMotion = useReducedMotion();
  const path = beamPathFromAnchors(finger, core);
  const strokeW = variant === "desktop" ? "0.22" : "0.38";
  const id = `hero-beam-${variant}`;

  return (
    <>
      <svg
        className="pointer-events-none absolute inset-0 z-[12] h-full w-full overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#e879f9" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <motion.path
          d={path}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={strokeW}
          strokeLinecap="round"
          initial={reducedMotion ? { pathLength: 1, opacity: 0.55 } : { pathLength: 0, opacity: 0 }}
          animate={
            reducedMotion
              ? { pathLength: 1, opacity: 0.55 }
              : { pathLength: 1, opacity: 0.6 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : { pathLength: { duration: 1.1, delay: 0.45, ease: "easeOut" }, opacity: { duration: 0.5, delay: 0.45 } }
          }
        />
      </svg>

      <HeroFingerPulse finger={finger} />
      <HeroCoreAbsorption core={core} variant={variant} />
    </>
  );
}

export function HeroFingerPulse({ finger }: { finger: SceneAnchor }) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute z-[13]"
      style={{
        left: `${finger.x}%`,
        top: `${finger.y}%`,
      }}
      aria-hidden
    >
      <motion.div
        className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_12px_4px_rgba(34,211,238,0.85)]"
        animate={
          reducedMotion
            ? { scale: 1, opacity: 0.95 }
            : { scale: [1, 1.2, 1], opacity: [0.9, 1, 0.9] }
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
        }
      />
    </div>
  );
}

function HeroCoreAbsorption({
  core,
  variant,
}: {
  core: SceneAnchor;
  variant: SceneVariant;
}) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  const size = variant === "desktop" ? "h-8 w-8" : "h-6 w-6";

  return (
    <div
      className="pointer-events-none absolute z-[13]"
      style={{ left: `${core.x}%`, top: `${core.y}%` }}
      aria-hidden
    >
      <motion.span
        className={`absolute ${size} -translate-x-1/2 -translate-y-1/2 rounded-full border border-fuchsia-400/40`}
        animate={{ scale: [0.4, 1.2], opacity: [0.5, 0] }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          delay: 1.65,
          ease: "easeOut",
        }}
      />
    </div>
  );
}
