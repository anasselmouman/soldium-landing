"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { DURATION, EASE_PREMIUM, VIEWPORT } from "@/lib/motion";

type RevealVariant = "fadeUp" | "fade" | "scale" | "blur";

type RevealProps = {
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  as?: "div" | "section" | "article" | "header" | "li" | "span" | "p";
  children?: ReactNode;
  className?: string;
};

const motionMap = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  li: motion.li,
  span: motion.span,
  p: motion.p,
} as const;

const variants: Record<RevealVariant, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.96, filter: "blur(4px)" },
    visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
  },
  blur: {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  },
};

export function Reveal({
  variant = "fadeUp",
  delay = 0,
  duration = DURATION.medium,
  as = "div",
  children,
  className,
}: RevealProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;

  if (reducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionComponent = motionMap[as];

  return (
    <MotionComponent
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={variants[variant]}
      transition={{ duration, delay, ease: EASE_PREMIUM }}
    >
      {children}
    </MotionComponent>
  );
}
