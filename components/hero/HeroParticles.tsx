"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  driftY: number;
  driftX: number;
};

type HeroParticlesProps = {
  coreAnchor?: { x: number; y: number };
};

function createParticles(count: number, coreAnchor: { x: number; y: number }): Particle[] {
  return Array.from({ length: count }, (_, id) => {
    const towardCore = id % 4 === 0;
    const baseX = Math.random() * 100;
    const baseY = Math.random() * 100;

    return {
      id,
      x: baseX,
      y: baseY,
      size: Math.random() * 1.2 + 0.4,
      opacity: Math.random() * 0.22 + 0.06,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 2,
      driftY: -(6 + Math.random() * 14),
      driftX: towardCore ? (coreAnchor.x - baseX) * 0.06 : (Math.random() - 0.5) * 8,
    };
  });
}

export function HeroParticles({ coreAnchor = { x: 46, y: 32 } }: HeroParticlesProps) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(8);

  useEffect(() => {
    const update = () => setCount(window.innerWidth < 768 ? 8 : 12);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const particles = useMemo(
    () => createParticles(count, coreAnchor),
    [count, coreAnchor],
  );

  if (reducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden>
        {particles.slice(0, 6).map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-cyan-400/60"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-cyan-400/70"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          initial={{ opacity: p.opacity * 0.4 }}
          animate={{
            opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.4],
            x: [0, p.driftX, 0],
            y: [0, p.driftY, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
