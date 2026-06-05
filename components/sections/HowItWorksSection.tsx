"use client";

import { motion } from "framer-motion";
import { howItWorks } from "@/lib/content/howItWorks";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/ui/SectionShell";
import { DURATION, EASE_PREMIUM, VIEWPORT } from "@/lib/motion";

export function HowItWorksSection() {
  const { steps } = howItWorks;
  const reducedMotion = useReducedMotion();

  return (
    <SectionShell id={howItWorks.id} divider="top">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40">
        <SectionHeader
          label={howItWorks.label}
          title={howItWorks.title}
          subtitle={howItWorks.subtitle}
        />

        <div className="relative mt-14 lg:mt-20">
          <div
            className="pointer-events-none absolute inset-x-[18%] top-[2.75rem] hidden h-px overflow-hidden lg:block"
            aria-hidden
          >
            {reducedMotion ? (
              <>
                <div className="h-full bg-gradient-to-l from-fuchsia-500/25 via-cyan-400/35 to-cyan-400/25" />
                <div className="absolute inset-y-[-3px] inset-x-0 bg-gradient-to-l from-fuchsia-500/10 via-cyan-400/15 to-cyan-400/10 blur-sm" />
              </>
            ) : (
              <>
                <motion.div
                  className="h-full origin-right bg-gradient-to-l from-fuchsia-500/25 via-cyan-400/35 to-cyan-400/25"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: DURATION.slow, ease: EASE_PREMIUM }}
                />
                <motion.div
                  className="absolute inset-y-[-3px] inset-x-0 origin-right bg-gradient-to-l from-fuchsia-500/10 via-cyan-400/15 to-cyan-400/10 blur-sm"
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: DURATION.slow, delay: 0.1, ease: EASE_PREMIUM }}
                />
              </>
            )}
          </div>

          <Stagger as="ol" className="grid gap-14 sm:gap-16 lg:grid-cols-3 lg:gap-10">
            {steps.map((step, index) => (
              <StaggerItem as="li" key={step.id} className="relative flex flex-col">
                {index < steps.length - 1 ? (
                  <div
                    className="pointer-events-none absolute -bottom-8 start-6 top-[4.5rem] w-px overflow-hidden lg:hidden"
                    aria-hidden
                  >
                    {reducedMotion ? (
                      <div className="h-full bg-gradient-to-b from-cyan-400/30 via-cyan-400/15 to-fuchsia-500/20" />
                    ) : (
                      <motion.div
                        className="h-full origin-top bg-gradient-to-b from-cyan-400/30 via-cyan-400/15 to-fuchsia-500/20"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: "-8% 0px" }}
                        transition={{
                          duration: DURATION.medium,
                          delay: 0.2 + index * 0.15,
                          ease: EASE_PREMIUM,
                        }}
                      />
                    )}
                  </div>
                ) : null}

                <div className="relative flex items-start gap-5 lg:flex-col lg:gap-0">
                  <div className="relative shrink-0 lg:mb-6">
                    <span
                      className="pointer-events-none absolute inset-0 rounded-full bg-cyan-400/10 blur-xl"
                      aria-hidden
                    />
                    <motion.span
                      className="relative flex size-12 items-center justify-center rounded-full border border-cyan-400/25 bg-[#030508]/80 lg:size-14"
                      whileHover={
                        reducedMotion
                          ? undefined
                          : {
                              borderColor: "rgba(34,211,238,0.45)",
                              boxShadow: "0 0 24px rgba(34,211,238,0.15)",
                            }
                      }
                    >
                      <span className="font-[family-name:var(--font-orbitron)] text-lg font-bold text-cyan-300/90 lg:text-xl">
                        {step.number}
                      </span>
                    </motion.span>
                  </div>

                  <div className="min-w-0 flex-1 lg:flex-none">
                    <h3 className="text-xl font-bold leading-snug text-cyan-50 sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-cyan-100/60 sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </SectionShell>
  );
}
