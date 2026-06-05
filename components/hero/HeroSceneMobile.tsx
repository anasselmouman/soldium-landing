"use client";

import { motion } from "framer-motion";
import {
  HeroContentMobile,
  HeroTitleMobile,
} from "./HeroContent";
import { HeroEnergyCore } from "./HeroEnergyCore";
import { HeroRobot } from "./HeroRobot";
import { HeroSceneConnection } from "./HeroSceneConnection";
import { HeroTextSafeZone } from "./HeroTextSafeZone";
import { heroScene } from "./heroSceneConfig";
import type { HeroScrollMotion } from "./useHeroScroll";
import { useReducedMotion } from "./useReducedMotion";

type HeroSceneMobileProps = {
  scroll: HeroScrollMotion;
};

export function HeroSceneMobile({ scroll }: HeroSceneMobileProps) {
  const reducedMotion = useReducedMotion();
  const { finger, core, coreFloat } = heroScene.mobile;

  return (
    <div className="relative flex min-h-[calc(100dvh-4rem)] w-full flex-col overflow-hidden">
      {/* Robot + beam + core — full scene layer (face sits in gap under title) */}
      <div className="pointer-events-none absolute inset-0 z-[6]">
        <motion.div className="absolute inset-0" style={{ y: scroll.robotScrollY }}>
          <HeroRobot variant="mobile" />
        </motion.div>
        <HeroSceneConnection variant="mobile" finger={finger} core={core} />

        <motion.div
          className="absolute z-[14] -translate-x-1/2 -translate-y-1/2"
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
            <HeroEnergyCore size="md" />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="relative z-20 shrink-0 px-5 pb-2 pt-2"
        style={{ opacity: scroll.contentOpacity, y: scroll.contentScrollY }}
      >
        <HeroTextSafeZone variant="mobile-top">
          <HeroTitleMobile />
        </HeroTextSafeZone>
      </motion.div>

      {/* Spacer — keeps gap between title and body copy where the face lives */}
      <div className="relative min-h-[34vh] flex-1 shrink-0" aria-hidden />

      <motion.div
        className="relative z-20 shrink-0 px-5 pb-8 pt-4"
        style={{ opacity: scroll.contentOpacity, y: scroll.contentScrollY }}
      >
        <HeroTextSafeZone variant="mobile-bottom">
          <HeroContentMobile />
        </HeroTextSafeZone>
      </motion.div>
    </div>
  );
}
