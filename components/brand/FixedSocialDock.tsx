"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { officialChannels } from "@/lib/constants";
import { EASE_PREMIUM } from "@/lib/motion";

type ChannelId = (typeof officialChannels)[number]["id"];

const channelGradients: Record<ChannelId, string> = {
  telegram: "from-[#2aabee] to-[#229ed9]",
  instagram: "from-[#f09433] via-[#e6683c] to-[#bc1888]",
  facebook: "from-[#1877f2] to-[#0d5dbf]",
  whatsapp: "from-[#25d366] to-[#128c7e]",
};

function ChannelIcon({ id, className = "h-5 w-5" }: { id: ChannelId; className?: string }) {
  switch (id) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.97.24 2.43.403a4.92 4.92 0 0 1 1.75 1.14 4.92 4.92 0 0 1 1.14 1.75c.163.46.349 1.26.403 2.43.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.403 2.43a4.92 4.92 0 0 1-1.14 1.75 4.92 4.92 0 0 1-1.75 1.14c-.46.163-1.26.349-2.43.403-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.97-.24-2.43-.403a4.92 4.92 0 0 1-1.75-1.14 4.92 4.92 0 0 1-1.14-1.75c-.163-.46-.349-1.26-.403-2.43C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.054-1.17.24-1.97.403-2.43a4.92 4.92 0 0 1 1.14-1.75 4.92 4.92 0 0 1 1.75-1.14c.46-.163 1.26-.349 2.43-.403C8.416 2.175 8.796 2.163 12 2.163M12 0C8.741 0 8.333.014 7.053.072 5.775.132 4.905.333 4.14.63a6.87 6.87 0 0 0-2.51 1.64A6.87 6.87 0 0 0 .63 4.14C.333 4.905.132 5.775.072 7.053.014 8.333 0 8.741 0 12c0 3.259.014 3.667.072 4.947.06 1.277.261 2.148.558 2.913a6.87 6.87 0 0 0 1.64 2.51 6.87 6.87 0 0 0 2.51 1.64c.765.297 1.636.498 2.913.558C8.333 23.986 8.741 24 12 24c3.259 0 3.667-.014 4.947-.072 1.277-.06 2.148-.261 2.913-.558a6.87 6.87 0 0 0 2.51-1.64 6.87 6.87 0 0 0 1.64-2.51c.297-.765.498-1.636.558-2.913.058-1.28.072-1.688.072-4.947 0-3.259-.014-3.667-.072-4.947-.06-1.277-.261-2.148-.558-2.913a6.87 6.87 0 0 0-1.64-2.51A6.87 6.87 0 0 0 19.86.63c-.765-.297-1.636-.498-2.913-.558C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      );
  }
}

const externalLinkProps = {
  target: "_blank" as const,
  rel: "noopener noreferrer",
};

/** عمود دوائر القنوات الرسمية — يسار الشاشة، يظهر بعد التمرير */
export function FixedSocialDock() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById("hero");
    const launch = document.getElementById("launch");
    if (!hero) return;

    const update = () => {
      const pastHero = hero.getBoundingClientRect().bottom < 120;
      const scrolledEnough =
        window.scrollY > Math.min(320, window.innerHeight * 0.28);
      const launchVisible = launch
        ? launch.getBoundingClientRect().top < window.innerHeight * 0.9
        : false;
      setVisible(pastHero && scrolledEnough && !launchVisible);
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
        <motion.nav
          key="social-rail"
          className="fixed left-3 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2.5 sm:left-5 sm:gap-3"
          aria-label="قنوات صولديوم الرسمية"
          initial={reducedMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, x: -12 }}
          transition={{ duration: 0.4, ease: EASE_PREMIUM }}
        >
          <span
            className="pointer-events-none absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent"
            aria-hidden
          />

          {officialChannels.map((channel) => (
            <Link
              key={channel.id}
              href={channel.href}
              {...externalLinkProps}
              className={`relative flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-[0_4px_20px_rgba(0,0,0,0.35)] transition-[transform,box-shadow] duration-300 hover:scale-105 hover:shadow-[0_6px_28px_rgba(34,211,238,0.18)] ${
                channelGradients[channel.id]
              } ${
                channel.primary
                  ? "h-11 w-11 ring-2 ring-cyan-400/35 ring-offset-2 ring-offset-[#030508] sm:h-12 sm:w-12"
                  : "h-9 w-9 sm:h-10 sm:w-10"
              }`}
              aria-label={`${channel.labelAr} — ${channel.hintAr}`}
              title={channel.labelAr}
            >
              <ChannelIcon
                id={channel.id}
                className={
                  channel.primary
                    ? "h-[1.15rem] w-[1.15rem] sm:h-5 sm:w-5"
                    : "h-4 w-4 sm:h-[1.1rem] sm:w-[1.1rem]"
                }
              />
            </Link>
          ))}
        </motion.nav>
      ) : null}
    </AnimatePresence>
  );
}
