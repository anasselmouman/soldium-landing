"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/components/hero/useReducedMotion";

type VisualPlaceholderProps = {
  label: string;
  variant?: "robot" | "logo" | "chart" | "network" | "fragment" | "story" | "generic";
  className?: string;
  aspect?: "square" | "video" | "wide" | "tall";
  slotId?: string;
};

const variantStyles: Record<
  NonNullable<VisualPlaceholderProps["variant"]>,
  string
> = {
  robot:
    "border-fuchsia-500/30 bg-gradient-to-b from-fuchsia-500/10 to-cyan-500/5",
  logo: "border-cyan-400/40 bg-gradient-to-br from-cyan-500/10 via-blue-600/5 to-fuchsia-500/10",
  chart: "border-cyan-400/25 bg-gradient-to-t from-cyan-500/10 to-transparent",
  network:
    "border-blue-500/30 bg-gradient-to-br from-blue-600/10 to-fuchsia-500/5",
  fragment: "border-cyan-400/20 bg-cyan-500/5",
  story: "border-blue-500/25 bg-gradient-to-br from-blue-600/8 to-cyan-500/5",
  generic: "border-white/10 bg-white/[0.02]",
};

const aspectStyles: Record<
  NonNullable<VisualPlaceholderProps["aspect"]>,
  string
> = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[21/9] min-h-[200px]",
  tall: "aspect-[3/4] min-h-[240px]",
};

export function VisualPlaceholder({
  label,
  variant = "generic",
  className = "",
  aspect = "video",
  slotId,
}: VisualPlaceholderProps) {
  const reducedMotion = useReducedMotion();

  return (
    <Reveal variant="scale" duration={0.75}>
      <motion.div
        data-visual-slot={slotId}
        data-visual-variant={variant}
        className={`
          group relative flex w-full items-center justify-center overflow-hidden rounded-2xl border
          ${variantStyles[variant]}
          ${aspectStyles[aspect]}
          ${className}
        `}
        whileHover={
          reducedMotion
            ? undefined
            : {
                borderColor: "rgba(34,211,238,0.35)",
                transition: { duration: 0.35 },
              }
        }
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 211, 238, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 211, 238, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
          }}
          aria-hidden
        />
        {!reducedMotion && (
          <motion.div
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-cyan-400/[0.04] to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
            aria-hidden
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#030508_85%)]" />
        <p className="relative z-10 max-w-[85%] px-4 text-center text-sm font-medium leading-relaxed text-cyan-100/70">
          {label}
        </p>
        <span className="absolute right-3 top-3 rounded-md border border-cyan-400/20 bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-cyan-400/60">
          {variant}
        </span>
      </motion.div>
    </Reveal>
  );
}
