"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { EASE_PREMIUM } from "@/lib/motion";

type SurfaceCardProps = {
  as?: "article" | "div";
  className?: string;
  children?: ReactNode;
};

const cardMap = {
  article: motion.article,
  div: motion.div,
} as const;

export function SurfaceCard({
  as = "article",
  className = "",
  children,
}: SurfaceCardProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;

  if (reducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionComponent = cardMap[as];

  return (
    <MotionComponent
      className={className}
      whileHover={{
        y: -3,
        transition: { duration: 0.35, ease: EASE_PREMIUM },
      }}
      whileTap={{ scale: 0.995 }}
    >
      {children}
    </MotionComponent>
  );
}
