"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { DURATION, EASE_PREMIUM, VIEWPORT } from "@/lib/motion";

export function SectionDivider() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        className="relative h-11 w-full overflow-hidden bg-[#030508]"
        aria-hidden
      >
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-l from-transparent via-cyan-400/25 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md border border-cyan-400/25 bg-[#030508]/90 opacity-70">
          <Image src="/assets/logo.png" alt="" fill className="object-contain p-0.5" sizes="20px" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative h-11 w-full overflow-hidden bg-[#030508]"
      aria-hidden
    >
      <motion.div
        className="absolute inset-x-0 top-1/2 h-px origin-center -translate-y-1/2 bg-gradient-to-l from-transparent via-cyan-400/25 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: DURATION.slow, ease: EASE_PREMIUM }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: DURATION.medium, delay: 0.2, ease: EASE_PREMIUM }}
      >
        <motion.div
          className="relative h-5 w-5 overflow-hidden rounded-md border border-cyan-400/30 bg-[#030508]/90 shadow-[0_0_12px_rgba(34,211,238,0.4)]"
          animate={{
            boxShadow: [
              "0 0 12px rgba(34,211,238,0.4)",
              "0 0 22px rgba(34,211,238,0.7)",
              "0 0 12px rgba(34,211,238,0.4)",
            ],
          }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src="/assets/logo.png" alt="" fill className="object-contain p-0.5" sizes="20px" />
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-[20%] top-1/2 h-8 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06),transparent_70%)]" />
    </div>
  );
}
