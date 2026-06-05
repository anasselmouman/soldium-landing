"use client";

import { BrandMark } from "@/components/brand/BrandMark";
import { conversion, finalCta } from "@/lib/content/ar";
import { LaunchHeroVisual } from "@/components/visual/LaunchHeroVisual";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { TelegramCta } from "@/components/conversion/TelegramCta";
import { CyberGrid } from "@/components/ui/CyberGrid";
import { SectionGlow } from "@/components/ui/SectionGlow";
import { sectionPad } from "@/lib/ui/sectionSpacing";

export function FinalCTASection() {
  return (
    <section
      id={finalCta.id}
      className="relative overflow-hidden bg-[#030508]"
      aria-label="دعوة الإطلاق"
    >
      <SectionGlow variant="cta" />
      <CyberGrid opacity={0.25} />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 bg-gradient-to-b from-[#030508] to-transparent" aria-hidden />

      <Stagger className={`relative z-10 mx-auto max-w-3xl px-6 text-center ${sectionPad.ctaCompact}`}>
        <StaggerItem>
          <div className="flex justify-center">
            <BrandMark variant="inline" />
          </div>
        </StaggerItem>

        <StaggerItem>
          <span className="mt-3 inline-block text-xs font-semibold tracking-[0.35em] text-cyan-400/80">
            {finalCta.chapter}
          </span>
        </StaggerItem>

        <StaggerItem>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-transparent sm:text-4xl lg:text-5xl bg-gradient-to-l from-cyan-200 via-white to-fuchsia-200 bg-clip-text">
            {finalCta.title}
          </h2>
        </StaggerItem>

        <StaggerItem>
          <p className="mx-auto mt-3 max-w-xl text-lg text-cyan-100/75">
            {finalCta.subtitle}
          </p>
        </StaggerItem>

        <StaggerItem>
          <div className="mx-auto mt-4 max-w-lg space-y-2">
            <p
              className="font-[family-name:var(--font-orbitron)] text-sm font-bold tracking-wide text-cyan-200/90 sm:text-base"
              aria-label="خطوات البدء"
            >
              {finalCta.steps.join(" → ")}
            </p>
            <p className="text-base leading-relaxed text-cyan-100/50">
              {finalCta.body}
            </p>
          </div>
        </StaggerItem>

        <StaggerItem>
          <LaunchHeroVisual />
        </StaggerItem>

        <StaggerItem>
          <div className="flex flex-col items-center gap-2">
            <TelegramCta variant="primary" showEase={false} className="items-center">
              {conversion.primaryCta}
            </TelegramCta>
            <p className="text-sm text-cyan-400/50">{finalCta.trust}</p>
          </div>
        </StaggerItem>

        <StaggerItem>
          <p className="mx-auto mt-4 max-w-lg text-xs font-medium leading-relaxed text-cyan-400/45 sm:text-sm">
            {finalCta.reassurances.join(" · ")}
          </p>
        </StaggerItem>

      </Stagger>

      <Reveal variant="fade" duration={0.5}>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-cyan-400/30 to-transparent"
          aria-hidden
        />
      </Reveal>
    </section>
  );
}
