"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { TelegramCta } from "@/components/conversion/TelegramCta";
import { conversion, hero } from "@/lib/content/ar";

function HeroBrandTitle({ size = "desktop" }: { size?: "desktop" | "mobile" }) {
  const isDesktop = size === "desktop";
  const logoBox = isDesktop
    ? "h-[clamp(3rem,7vw,5.5rem)] w-[clamp(3rem,7vw,5.5rem)]"
    : "h-[clamp(2.75rem,12vw,3.75rem)] w-[clamp(2.75rem,12vw,3.75rem)]";
  const textClass = isDesktop
    ? "font-[family-name:var(--font-orbitron)] text-[clamp(2.5rem,5.8vw,5.75rem)] font-black leading-none tracking-[0.06em] xl:text-[6rem]"
    : "font-[family-name:var(--font-orbitron)] text-[clamp(2.25rem,12vw,3.5rem)] font-black leading-none tracking-[0.08em]";

  return (
    <h1
      className={`inline-flex items-center gap-3 sm:gap-4 ${isDesktop ? "flex-row-reverse" : "flex-row"} justify-center`}
      aria-label={hero.headlineAr}
    >
      <span
        className={`relative shrink-0 overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-[#060a12] to-fuchsia-500/15 shadow-[0_0_32px_rgba(34,211,238,0.25)] ${logoBox}`}
      >
        <Image
          src="/assets/logo.webp"
          alt=""
          fill
          className="object-contain p-[12%] drop-shadow-[0_0_16px_rgba(34,211,238,0.55)]"
          sizes={isDesktop ? "88px" : "60px"}
          priority
          aria-hidden
        />
      </span>
      <span
        className={`${textClass} text-transparent bg-gradient-to-br from-cyan-200 via-white to-fuchsia-300 bg-clip-text drop-shadow-[0_0_40px_rgba(34,211,238,0.28)]`}
        style={{ WebkitTextFillColor: "transparent" }}
      >
        {hero.headlineEn}
      </span>
    </h1>
  );
}

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.55 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] as const },
  },
};

type HeroCTAsProps = {
  fullWidth?: boolean;
  layout?: "desktop" | "mobile";
};

export function HeroCTAs({ fullWidth = false, layout = "mobile" }: HeroCTAsProps) {
  const isDesktop = layout === "desktop";

  return (
    <div
      className={`flex flex-col gap-4 ${
        fullWidth || isDesktop ? "w-full" : ""
      } ${isDesktop ? "items-stretch" : ""}`}
    >
      <TelegramCta
        variant="primary"
        showEase
        stackAlign={fullWidth || isDesktop ? "stretch" : "center"}
        className={
          fullWidth
            ? "w-full"
            : isDesktop
              ? "w-full"
              : "items-end sm:items-start"
        }
      >
        {hero.ctaPrimary}
      </TelegramCta>

      <Link
        href="#inside"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("inside")?.scrollIntoView({ behavior: "smooth" });
        }}
        className={`inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-9 py-4 text-base font-semibold text-cyan-100/70 backdrop-blur-md transition-colors hover:border-cyan-400/30 hover:bg-white/[0.06] hover:text-cyan-50 sm:text-lg ${
          fullWidth || isDesktop ? "w-full" : ""
        }`}
      >
        {hero.ctaSecondary}
      </Link>

      <p
        className={`text-sm leading-relaxed text-cyan-100/45 ${
          fullWidth ? "text-center" : isDesktop ? "w-full text-start" : "text-end sm:max-w-md"
        }`}
      >
        {conversion.firstStep}
      </p>
    </div>
  );
}

export function HeroContentDesktop() {
  return (
    <motion.div
      className="flex w-full min-w-0 max-w-full flex-col items-start gap-5 overflow-visible text-start"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <motion.header variants={item} className="w-full space-y-1">
        <div dir="ltr" className="w-full overflow-visible py-1 text-end">
          <HeroBrandTitle size="desktop" />
        </div>
        <p className="w-full text-xl font-bold text-cyan-100/85 sm:text-2xl">
          {hero.headlineAr}
        </p>
      </motion.header>

      <motion.p
        variants={item}
        className="w-full text-lg font-semibold leading-snug text-cyan-50/90"
      >
        {hero.subtitle}
      </motion.p>

      <motion.p
        variants={item}
        className="w-full text-sm leading-relaxed text-cyan-100/50 sm:text-base"
      >
        {hero.description}
      </motion.p>

      <motion.div variants={item} className="w-full pt-1">
        <HeroCTAs layout="desktop" />
      </motion.div>
    </motion.div>
  );
}

export function HeroContentMobile() {
  return (
    <motion.div
      className="flex w-full flex-col items-center gap-5 text-center"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <motion.p
        variants={item}
        className="max-w-xs text-lg font-semibold leading-snug text-cyan-50/95"
      >
        {hero.subtitle}
      </motion.p>

      <motion.p
        variants={item}
        className="max-w-sm text-sm leading-relaxed text-cyan-100/50"
      >
        {hero.description}
      </motion.p>

      <motion.div variants={item} className="mt-1 w-full max-w-sm px-1">
        <HeroCTAs fullWidth />
      </motion.div>
    </motion.div>
  );
}

export function HeroTitleMobile() {
  return (
    <motion.div
      dir="ltr"
      className="w-full text-center"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <HeroBrandTitle size="mobile" />
      <p className="mt-2 text-lg font-bold text-cyan-100/80">{hero.headlineAr}</p>
    </motion.div>
  );
}
