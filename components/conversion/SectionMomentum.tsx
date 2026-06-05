"use client";

import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TelegramCta } from "@/components/conversion/TelegramCta";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { site } from "@/lib/content/ar";
import { sectionGap } from "@/lib/ui/sectionSpacing";

type SectionMomentumProps = {
  bridge: string;
  next?: {
    href: string;
    label: string;
  };
  offerCta?: boolean;
  ctaHint?: string;
};

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return;
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export function SectionMomentum({
  bridge,
  next,
  offerCta = false,
  ctaHint,
}: SectionMomentumProps) {
  const reducedMotion = useReducedMotion();

  return (
    <Reveal className={sectionGap.momentum} delay={0.08}>
      <p className="mx-auto max-w-2xl text-center text-base leading-relaxed text-cyan-400/55">
        {bridge}
      </p>

      <div className="mt-5 flex flex-col items-center gap-4">
        {next ? (
          <motion.a
            href={next.href}
            onClick={(e) => scrollToSection(e, next.href)}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-300/80 transition-colors hover:text-cyan-200"
            whileHover={reducedMotion ? undefined : { x: -4 }}
            transition={{ duration: 0.25 }}
          >
            {next.label}
            <ChevronLeft
              className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-x-0.5"
              aria-hidden
            />
          </motion.a>
        ) : null}

        {offerCta ? (
          <div className="flex w-full max-w-md flex-col items-center gap-2 pt-2">
            {ctaHint ? (
              <p className="text-center text-sm text-cyan-100/50">{ctaHint}</p>
            ) : null}
            <TelegramCta variant="secondary">
              {site.cta}
            </TelegramCta>
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}
