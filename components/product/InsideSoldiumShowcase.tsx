"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  Headphones,
  Home,
  Share2,
  ShoppingBag,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { CatalogBreadthNote } from "@/components/ui/CatalogBreadthNote";
import { SectionMomentum } from "@/components/conversion/SectionMomentum";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { PhoneFrame } from "@/components/product/PhoneFrame";
import { insideSoldium } from "@/lib/content/insideSoldium";

const STEP_COUNT = insideSoldium.steps.length;

const STEP_ICONS: Record<string, LucideIcon> = {
  home: Home,
  services: ShoppingBag,
  payments: Wallet,
  referral: Share2,
  support: Headphones,
};

export function InsideSoldiumShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (reducedMotion) return;
    const idx = Math.min(
      STEP_COUNT - 1,
      Math.max(0, Math.floor(progress * STEP_COUNT)),
    );
    setActiveStep(idx);
  });

  const current = insideSoldium.steps[activeStep];

  return (
    <section
      ref={sectionRef}
      id={insideSoldium.id}
      className="relative border-t border-cyan-400/10 bg-[#030508]"
      style={{ height: reducedMotion ? "auto" : `${STEP_COUNT * 100}vh` }}
      aria-label={insideSoldium.title}
    >
      <div
        className={
          reducedMotion
            ? "relative px-6 py-24 sm:py-32"
            : "sticky top-0 flex h-[100dvh] flex-col overflow-hidden"
        }
      >
        <header className="relative z-10 shrink-0 px-6 pb-2 pt-16 text-center sm:pb-4 sm:pt-20 lg:pb-6 lg:pt-24">
          <div className="hidden justify-center sm:flex">
            <BrandMark variant="inline" />
          </div>
          <div className="mb-2 flex justify-center sm:hidden">
            <span className="relative h-8 w-8 overflow-hidden rounded-lg border border-cyan-400/25 bg-cyan-500/10">
              <Image src="/assets/logo.png" alt="" fill className="object-contain p-1" sizes="32px" />
            </span>
          </div>
          <h2 className="text-xl font-bold leading-tight text-transparent sm:mt-4 sm:text-3xl lg:text-4xl bg-gradient-to-l from-cyan-200 via-white to-fuchsia-200 bg-clip-text">
            {insideSoldium.title}
          </h2>
          <p className="mx-auto mt-1 max-w-lg text-sm text-cyan-100/60 sm:hidden">
            {insideSoldium.subtitle}
          </p>
          <p className="mx-auto mt-2 hidden max-w-lg text-sm text-cyan-100/60 sm:block sm:text-base">
            {insideSoldium.subtitleLong}
          </p>
          {!reducedMotion && (
            <p className="mt-2 hidden text-xs text-cyan-400/40 sm:block">
              {insideSoldium.scrollHint}
            </p>
          )}
        </header>

        {reducedMotion ? (
          <ReducedMotionStory />
        ) : (
          <ScrollStory activeStep={activeStep} current={current} sectionRef={sectionRef} />
        )}
      </div>

      {!reducedMotion ? (
        <div className="relative px-6 pb-24 pt-8">
          <SectionMomentum {...insideSoldium.momentum} />
        </div>
      ) : (
        <div className="px-6 pb-16">
          <SectionMomentum {...insideSoldium.momentum} />
        </div>
      )}

      {!reducedMotion && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030508] via-[#030508]/90 to-transparent"
          aria-hidden
        />
      )}
    </section>
  );
}

type Step = (typeof insideSoldium.steps)[number];

function ScrollStory({
  activeStep,
  current,
  sectionRef,
}: {
  activeStep: number;
  current: Step;
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  return (
    <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-3 px-6 pb-4 sm:gap-5 sm:pb-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:px-10 lg:pb-10">
      <nav
        className="order-2 flex flex-col gap-1 lg:order-1 lg:gap-2"
        aria-label="خطوات استكشاف المنظومة"
      >
        {insideSoldium.steps.map((step, index) => {
          const isActive = index === activeStep;
          const isPast = index < activeStep;
          const StepIcon = STEP_ICONS[step.id] ?? Home;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                if (!sectionRef.current) return;
                const sectionTop = sectionRef.current.offsetTop;
                const stepHeight = sectionRef.current.offsetHeight / STEP_COUNT;
                window.scrollTo({
                  top: sectionTop + stepHeight * index + 2,
                  behavior: "smooth",
                });
              }}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-start transition-all duration-500 sm:gap-3 sm:px-4 sm:py-3 ${
                isActive
                  ? "border-cyan-400/40 bg-cyan-500/10 shadow-[0_0_24px_rgba(34,211,238,0.12)]"
                  : isPast
                    ? "border-cyan-400/15 bg-white/[0.02] opacity-70"
                    : "border-cyan-400/8 bg-transparent opacity-45"
              }`}
              aria-current={isActive ? "step" : undefined}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg sm:h-8 sm:w-8 ${
                  isActive
                    ? "border border-cyan-400/30 bg-cyan-400/20 text-cyan-300"
                    : "border border-cyan-400/10 bg-cyan-400/5 text-cyan-400/50"
                }`}
              >
                <StepIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.75} aria-hidden />
              </span>
              <span
                className={`text-xs font-semibold sm:text-sm ${
                  isActive ? "text-cyan-50" : "text-cyan-100/55"
                }`}
              >
                {step.label}
              </span>
              {isActive && (
                <motion.span
                  layoutId="inside-active-dot"
                  className="ms-auto h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="order-1 flex shrink-0 origin-top justify-center scale-[0.82] sm:scale-90 lg:order-2 lg:scale-100">
        <PhoneFrame>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={current.image}
                alt={current.label}
                fill
                className="object-cover object-top"
                sizes="290px"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </PhoneFrame>
      </div>

      <div className="order-3 flex min-h-0 max-h-[28dvh] flex-col justify-center overflow-y-auto lg:order-3 lg:max-h-none lg:overflow-visible">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-cyan-400/15 bg-white/[0.02] p-3 sm:p-6"
          >
            <span className="text-xs font-semibold tracking-widest text-fuchsia-400/70">
              {current.step} — {current.label}
            </span>
            <h3 className="mt-1.5 text-base font-bold leading-snug text-cyan-50 sm:mt-3 sm:text-2xl">
              {current.headline}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-cyan-100/70 sm:mt-3 sm:text-base">
              {current.body}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-cyan-400/55 sm:mt-2 sm:text-sm">
              {current.detail}
            </p>
            {current.id === "services" ? (
              <CatalogBreadthNote variant="services" className="mt-3 !justify-start text-start" />
            ) : null}
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 h-px w-full overflow-hidden rounded-full bg-cyan-400/10 sm:mt-5">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-cyan-400 to-fuchsia-400"
            animate={{ scaleX: (activeStep + 1) / STEP_COUNT }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
    </div>
  );
}

function ReducedMotionStory() {
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-12">
      {insideSoldium.steps.map((step) => (
        <article key={step.id} className="flex flex-col gap-5">
          <PhoneFrame>
            <Image
              src={step.image}
              alt={step.label}
              fill
              className="object-cover object-top"
              sizes="290px"
            />
          </PhoneFrame>
          <div className="rounded-2xl border border-cyan-400/15 bg-white/[0.02] p-5">
            <span className="text-xs font-semibold text-fuchsia-400/70">
              {step.step} — {step.label}
            </span>
            <h3 className="mt-2 text-lg font-bold text-cyan-50">{step.headline}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cyan-100/70">{step.body}</p>
            {step.id === "services" ? (
              <CatalogBreadthNote variant="services" className="mt-3 !justify-start text-start" />
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
