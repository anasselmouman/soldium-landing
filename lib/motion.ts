/** Shared motion tokens — matches hero easing for site-wide consistency */
export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  fast: 0.45,
  medium: 0.65,
  slow: 0.85,
} as const;

export const VIEWPORT = {
  once: true,
  margin: "-10% 0px -6% 0px",
  amount: 0.25,
} as const;

export const STAGGER = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: 0.06 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: DURATION.medium, ease: EASE_PREMIUM },
    },
  },
} as const;
