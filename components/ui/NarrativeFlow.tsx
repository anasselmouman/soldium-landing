"use client";

import { motion } from "framer-motion";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

export type NarrativeStep = {
  title: string;
  body: string;
};

type NarrativeFlowProps = {
  steps: readonly NarrativeStep[];
  className?: string;
};

export function NarrativeFlow({ steps, className = "" }: NarrativeFlowProps) {
  const reducedMotion = useReducedMotion();

  return (
    <Stagger as="ol" className={`relative flex flex-col ${className}`}>
      {steps.map((step, index) => (
        <StaggerItem
          as="li"
          key={step.title}
          className="relative flex gap-5 pb-10 last:pb-0 sm:gap-6"
        >
          {index < steps.length - 1 ? (
            <span
              className="absolute start-[11px] top-7 bottom-0 w-px overflow-hidden"
              aria-hidden
            >
              {reducedMotion ? (
                <span className="block h-full bg-gradient-to-b from-cyan-400/35 via-cyan-400/15 to-transparent" />
              ) : (
                <motion.span
                  className="block h-full origin-top bg-gradient-to-b from-cyan-400/35 via-cyan-400/15 to-transparent"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{
                    duration: DURATION.slow,
                    delay: 0.15 + index * 0.12,
                    ease: EASE_PREMIUM,
                  }}
                />
              )}
            </span>
          ) : null}

          <motion.span
            className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-[#060a12] text-[10px] font-bold text-cyan-400/80"
            aria-hidden
            whileHover={
              reducedMotion
                ? undefined
                : {
                    borderColor: "rgba(34,211,238,0.55)",
                    boxShadow: "0 0 16px rgba(34,211,238,0.2)",
                  }
            }
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>

          <div className="min-w-0 flex-1 pb-1">
            <h3 className="text-lg font-bold text-cyan-50 sm:text-xl">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-cyan-100/65 sm:text-base">
              {step.body}
            </p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
