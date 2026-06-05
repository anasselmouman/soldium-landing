"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { STAGGER, VIEWPORT } from "@/lib/motion";

type StaggerProps = {
  as?: "div" | "ul" | "ol" | "section";
  className?: string;
  children?: ReactNode;
};

const staggerMap = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
  section: motion.section,
} as const;

export function Stagger({ as = "div", className, children }: StaggerProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;

  if (reducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionComponent = staggerMap[as];

  return (
    <MotionComponent
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={STAGGER.container}
    >
      {children}
    </MotionComponent>
  );
}

type StaggerItemProps = {
  as?: "div" | "li" | "article" | "span";
  className?: string;
  children?: ReactNode;
};

const itemMap = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  span: motion.span,
} as const;

export function StaggerItem({ as = "div", className, children }: StaggerItemProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;

  if (reducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionComponent = itemMap[as];

  return (
    <MotionComponent className={className} variants={STAGGER.item}>
      {children}
    </MotionComponent>
  );
}
