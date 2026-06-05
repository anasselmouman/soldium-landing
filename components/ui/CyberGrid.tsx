"use client";

import { motion } from "framer-motion";

type CyberGridProps = {
  className?: string;
  opacity?: number;
  size?: number;
  animated?: boolean;
};

export function CyberGrid({
  className = "",
  opacity = 0.35,
  size = 48,
  animated = false,
}: CyberGridProps) {
  const gridStyle = {
    opacity,
    backgroundImage: `
      linear-gradient(rgba(34, 211, 238, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(34, 211, 238, 0.06) 1px, transparent 1px)
    `,
    backgroundSize: `${size}px ${size}px`,
    backgroundPosition: "0px 0px",
  };

  if (!animated) {
    return (
      <div
        className={`pointer-events-none absolute inset-0 ${className}`}
        style={gridStyle}
        aria-hidden
      />
    );
  }

  return (
    <motion.div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={gridStyle}
      animate={{
        backgroundPosition: [`0px 0px`, `${size}px ${size}px`],
        opacity: [opacity * 0.85, opacity, opacity * 0.85],
      }}
      transition={{
        backgroundPosition: {
          duration: 48,
          repeat: Infinity,
          ease: "linear",
        },
        opacity: {
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      aria-hidden
    />
  );
}
