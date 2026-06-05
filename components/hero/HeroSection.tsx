"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { CyberGrid } from "@/components/ui/CyberGrid";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { HeroParticles } from "./HeroParticles";
import { HeroSceneDesktop } from "./HeroSceneDesktop";
import { HeroSceneMobile } from "./HeroSceneMobile";
import { useHeroBreakpoint } from "./useHeroBreakpoint";
import { useHeroScroll } from "./useHeroScroll";
import { useReducedMotion } from "./useReducedMotion";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const scroll = useHeroScroll(sectionRef, reducedMotion);
  const bp = useHeroBreakpoint();

  useEffect(() => {
    history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#030508] pt-16"
      aria-label="القسم الرئيسي"
    >
      <motion.div
        className="absolute inset-0 z-0 origin-center"
        style={{ scale: scroll.bgScale }}
      >
        <div className="absolute inset-0 bg-[#030508]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(128deg, rgba(34,211,238,0.05) 0%, transparent 38%, transparent 62%, rgba(232,121,249,0.06) 100%)",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_22%_48%,rgba(34,211,238,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_100%_80%,rgba(232,121,249,0.12),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_48%_38%,rgba(59,130,246,0.07),transparent_55%)]" />
        <CyberGrid opacity={0.16} size={64} animated={false} />
        <HeroParticles coreAnchor={{ x: 46, y: 32 }} />
        <HeroAtmosphere />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-[1600px]"
        style={{
          opacity: scroll.sceneOpacity,
          y: scroll.sceneY,
        }}
      >
        {bp === null && (
          <div
            className="min-h-[calc(100dvh-4rem)] w-full"
            aria-hidden
          />
        )}
        {bp === "desktop" && <HeroSceneDesktop scroll={scroll} />}
        {bp === "mobile" && <HeroSceneMobile scroll={scroll} />}
      </motion.div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-36 bg-gradient-to-t from-[#030508] via-[#030508]/90 to-transparent"
        aria-hidden
      />
    </section>
  );
}
