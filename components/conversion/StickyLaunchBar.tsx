"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TelegramCta } from "@/components/conversion/TelegramCta";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { conversion } from "@/lib/content/ar";
import { EASE_PREMIUM } from "@/lib/motion";

export function StickyLaunchBar() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById("hero");
    const launch = document.getElementById("launch");
    if (!hero) return;

    const update = () => {
      const pastHero = hero.getBoundingClientRect().bottom < 80;
      const launchVisible = launch
        ? launch.getBoundingClientRect().top < window.innerHeight * 0.9
        : false;
      setVisible(pastHero && !launchVisible);
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="sticky-bar"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-cyan-400/15 bg-[#030508]/92 px-4 py-3 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden"
          role="complementary"
          aria-label="فتح البوت"
          initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reducedMotion ? undefined : { y: "100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_PREMIUM }}
        >
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <p className="min-w-0 text-xs leading-snug text-cyan-100/55">
              {conversion.sticky.ease}
            </p>
            <TelegramCta variant="secondary">{conversion.sticky.label}</TelegramCta>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
