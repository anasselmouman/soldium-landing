"use client";

import { useScroll, useTransform, type MotionValue } from "framer-motion";
import type { RefObject } from "react";

export type HeroScrollMotion = {
  scrollYProgress: MotionValue<number>;
  sceneOpacity: MotionValue<number>;
  sceneY: MotionValue<number>;
  coreScale: MotionValue<number>;
  robotScrollY: MotionValue<number>;
  contentScrollY: MotionValue<number>;
  contentOpacity: MotionValue<number>;
  bgScale: MotionValue<number>;
};

export function useHeroScroll(
  sectionRef: RefObject<HTMLElement | null>,
  reducedMotion: boolean,
): HeroScrollMotion {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const sceneOpacity = useTransform(
    scrollYProgress,
    [0, 0.65, 0.92, 1],
    reducedMotion ? [1, 1, 1, 1] : [1, 0.95, 0.75, 0.5],
  );
  const sceneY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -56]);
  const coreScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reducedMotion ? [1, 1, 1] : [1, 1.04, 1.1],
  );
  const robotScrollY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -72]);
  const contentScrollY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -36]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.6, 1],
    reducedMotion ? [1, 1, 1] : [1, 0.95, 0.7],
  );
  const bgScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [1, 1.06]);

  return {
    scrollYProgress,
    sceneOpacity,
    sceneY,
    coreScale,
    robotScrollY,
    contentScrollY,
    contentOpacity,
    bgScale,
  };
}
