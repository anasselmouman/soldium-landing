"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { heroScene, type SceneVariant } from "./heroSceneConfig";
import { useReducedMotion } from "./useReducedMotion";

type HeroRobotProps = {
  variant: SceneVariant;
};

export function HeroRobot({ variant }: HeroRobotProps) {
  const reducedMotion = useReducedMotion();
  const layout = heroScene[variant];
  const { robot } = layout;
  const isDesktop = variant === "desktop";

  return (
    <motion.div
      className={`pointer-events-none absolute z-[8] ${
        !isDesktop ? "left-1/2 -translate-x-1/2" : ""
      }`}
      style={{
        width: robot.width,
        height: robot.height,
        ...(robot.top != null
          ? { top: robot.top, bottom: robot.bottom ?? "auto" }
          : { bottom: robot.bottom }),
        ...(isDesktop ? { insetInlineStart: robot.insetInlineStart } : {}),
      }}
      initial={
        reducedMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: isDesktop ? 56 : 32 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0 : isDesktop ? 1.35 : 1,
        delay: reducedMotion ? 0 : isDesktop ? 0.05 : 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div
        className="absolute inset-x-[-20%] bottom-0 h-[45%] bg-gradient-to-t from-cyan-500/16 via-fuchsia-500/6 to-transparent blur-xl"
        aria-hidden
      />

      <div
        className="relative h-full w-full"
        style={
          !isDesktop && robot.translateY
            ? { transform: `translateY(${robot.translateY})` }
            : undefined
        }
      >
        <div className="hero-robot-mask relative h-full w-full">
          <Image
            src="/assets/robot-hero.webp"
            alt={isDesktop ? "" : "دليل صولديوم الذكي"}
            fill
            priority
            sizes={
              isDesktop
                ? "(min-width: 1280px) min(88vw, 1200px), 85vw"
                : "min(100vw, 640px)"
            }
            className="object-contain drop-shadow-[0_0_48px_rgba(34,211,238,0.2)]"
            style={{ objectPosition: robot.objectPosition }}
            aria-hidden={isDesktop}
          />
        </div>
      </div>
    </motion.div>
  );
}
