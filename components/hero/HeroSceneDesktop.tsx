"use client";

import { motion } from "framer-motion";
import { HeroContentDesktop } from "./HeroContent";
import { HeroEnergyCore } from "./HeroEnergyCore";
import { HeroRobot } from "./HeroRobot";
import { HeroSceneConnection } from "./HeroSceneConnection";
import { HeroTextSafeZone } from "./HeroTextSafeZone";
import { heroScene } from "./heroSceneConfig";
import type { HeroScrollMotion } from "./useHeroScroll";
import { useReducedMotion } from "./useReducedMotion";

type HeroSceneDesktopProps = {
  scroll: HeroScrollMotion;
};

export function HeroSceneDesktop({ scroll }: HeroSceneDesktopProps) {
  const reducedMotion = useReducedMotion();
  const { finger, core, textSafe, coreFloat } = heroScene.desktop;

  return (
    <div className="relative min-h-[calc(100dvh-4rem)] w-full">
      <motion.div style={{ y: scroll.robotScrollY }}>
        <HeroRobot variant="desktop" />
      </motion.div>

      <HeroSceneConnection variant="desktop" finger={finger} core={core} />

      <motion.div
        className="pointer-events-none absolute z-[14] -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${core.x}%`,
          top: `${core.y}%`,
          scale: scroll.coreScale,
        }}
      >
        <motion.div
          animate={reducedMotion ? {} : { y: [0, -coreFloat.y, 0] }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  duration: coreFloat.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <HeroEnergyCore size="lg" />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute z-20 overflow-visible"
        style={{
          ...(textSafe.left != null
            ? { left: textSafe.left, right: "auto" }
            : { insetInlineEnd: textSafe.insetInlineEnd }),
          top: textSafe.top,
          width: textSafe.maxWidth,
          y: scroll.contentScrollY,
          opacity: scroll.contentOpacity,
        }}
      >
        <div className="-translate-y-1/2 overflow-visible">
          <HeroTextSafeZone variant="desktop">
            <HeroContentDesktop />
          </HeroTextSafeZone>
        </div>
      </motion.div>
    </div>
  );
}
