"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Layers, Link2Off, MessageCircle, Unplug } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { site } from "@/lib/content/ar";

const HUB_PILLS = ["شحن", "طلب", "متابعة", "إحالة"] as const;

export function StoryScenarioVisual() {
  const reducedMotion = useReducedMotion();

  return (
    <Reveal className="mb-8 sm:mb-10" delay={0.05}>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Traditional — fragmented */}
        <div className="relative overflow-hidden rounded-2xl border border-dashed border-amber-500/25 bg-gradient-to-b from-amber-500/[0.05] to-transparent p-5 sm:p-6">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-200/70">
            <Unplug className="h-3.5 w-3.5" aria-hidden />
            السوق التقليدي
          </p>
          <div className="grid grid-cols-2 gap-3 min-h-[160px]">
            {[
              { Icon: Link2Off, label: "وسطاء" },
              { Icon: Layers, label: "أدوات متفرقة" },
              { Icon: MessageCircle, label: "ردود يدوية" },
              { Icon: Unplug, label: "غموض بعد الدفع" },
            ].map(({ Icon, label }, i) => (
              <motion.div
                key={label}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-amber-500/15 bg-[#060a12]/60 px-3 py-4"
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        y: [0, i % 2 === 0 ? -4 : 4, 0],
                        opacity: [0.7, 1, 0.7],
                      }
                }
                transition={
                  reducedMotion
                    ? undefined
                    : { duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <Icon className="h-5 w-5 text-amber-300/60" strokeWidth={1.5} aria-hidden />
                <span className="text-center text-[11px] font-medium leading-snug text-cyan-100/45">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Soldium — unified hub */}
        <div className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-l from-cyan-500/10 via-[#060a12]/50 to-fuchsia-500/8 p-5 sm:p-6">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wide text-cyan-300/90">
            <span className="relative h-5 w-5 shrink-0 overflow-hidden rounded-md border border-cyan-400/30">
              <Image src="/assets/logo.png" alt="" fill className="object-contain p-0.5" sizes="20px" />
            </span>
            {site.name}
          </p>

          <div className="flex min-h-[200px] flex-col items-center justify-center gap-5 sm:min-h-[220px]">
            <div className="relative flex flex-col items-center gap-3 text-center">
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                aria-hidden
              >
                <div className="h-24 w-24 rounded-full border border-cyan-400/20 bg-cyan-500/5 shadow-[0_0_40px_rgba(34,211,238,0.12)] sm:h-28 sm:w-28" />
                {!reducedMotion && (
                  <motion.div
                    className="absolute h-32 w-32 rounded-full border border-fuchsia-400/15 sm:h-36 sm:w-36"
                    animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.6, 0.35] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
              </div>

              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/10 shadow-[0_0_32px_rgba(34,211,238,0.2)] sm:h-16 sm:w-16">
                  <Image
                    src="/assets/logo.png"
                    alt=""
                    fill
                    className="object-contain p-2 drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]"
                    sizes="64px"
                  />
                </div>
                <span className="text-sm font-bold text-cyan-50 sm:text-base">منظومة واحدة</span>
                <span className="text-xs text-cyan-400/60">داخل تيليجرام</span>
              </div>
            </div>

            <div
              className="grid w-full max-w-[280px] grid-cols-4 gap-2"
              role="list"
              aria-label="قدرات المنظومة"
            >
              {HUB_PILLS.map((label) => (
                <span
                  key={label}
                  role="listitem"
                  className="rounded-lg border border-cyan-400/20 bg-[#030508]/90 px-1 py-1.5 text-center text-[10px] font-semibold leading-tight text-cyan-300/85 sm:text-[11px]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
