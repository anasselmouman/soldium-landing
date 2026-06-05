"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { logoFragmentSlices } from "@/lib/content/insideSoldium";
import { useReducedMotion } from "@/components/hero/useReducedMotion";

function LogoFragment({
  slice,
  scrollYProgress,
  reducedMotion,
  index,
}: {
  slice: (typeof logoFragmentSlices)[number];
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
  index: number;
}) {
  const x = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [`${slice.scatter.x}vw`, `${slice.scatter.x * 0.35}vw`, `${slice.target.x}vw`],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [`${slice.scatter.y}vh`, `${slice.scatter.y * 0.35}vh`, `${slice.target.y}vh`],
  );
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [slice.scatter.rotate, slice.target.rotate],
  );
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.7, 1], [0.08, 0.24, 0.2, 0.12]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);

  return (
    <motion.div
      className="pointer-events-none absolute will-change-transform"
      style={{
        right: `${6 + index * 1.5}%`,
        top: `${8 + index * 10}%`,
        x: reducedMotion ? `${slice.target.x}vw` : x,
        y: reducedMotion ? `${slice.target.y}vh` : y,
        rotate: reducedMotion ? slice.target.rotate : rotate,
        opacity: reducedMotion ? 0.12 : opacity,
        scale: reducedMotion ? 1 : scale,
        width: slice.size,
        height: slice.size,
      }}
      aria-hidden
    >
      <div
        className="relative h-full w-full drop-shadow-[0_0_16px_rgba(34,211,238,0.15)]"
        style={{ clipPath: slice.clip, WebkitClipPath: slice.clip }}
      >
        <Image
          src="/assets/logo-3d.webp"
          alt=""
          fill
          loading="lazy"
          className="object-contain"
          sizes={`${slice.size}px`}
          aria-hidden
        />
      </div>
    </motion.div>
  );
}

export function LogoFragmentLayer() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_80%_30%,rgba(34,211,238,0.04),transparent_55%)]" />

      {!reducedMotion &&
        logoFragmentSlices.map((slice, index) => (
          <LogoFragment
            key={slice.id}
            slice={slice}
            scrollYProgress={scrollYProgress}
            reducedMotion={reducedMotion}
            index={index}
          />
        ))}
    </div>
  );
}
