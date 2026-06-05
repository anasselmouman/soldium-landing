"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PhoneFrame } from "@/components/product/PhoneFrame";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { insideSoldium } from "@/lib/content/insideSoldium";

export function LaunchHeroVisual() {
  const reducedMotion = useReducedMotion();
  const preview = insideSoldium.steps[0];

  return (
    <div className="relative mx-auto mb-4 flex min-h-0 w-full max-w-md items-center justify-center sm:mb-6">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(240px,65vw)] w-[min(240px,65vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.12),transparent_70%)]"
        animate={
          reducedMotion
            ? undefined
            : { scale: [1, 1.04, 1], opacity: [0.5, 0.85, 0.5] }
        }
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="relative scale-[0.88] sm:scale-100">
        <PhoneFrame>
          <Image
            src={preview.image}
            alt={preview.label}
            fill
            className="object-cover object-top"
            sizes="260px"
            priority={false}
          />
        </PhoneFrame>
      </div>
    </div>
  );
}
