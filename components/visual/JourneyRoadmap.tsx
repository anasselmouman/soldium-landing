"use client";

import {
  ArrowDownToLine,
  ClipboardList,
  LogIn,
  Search,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { journey } from "@/lib/content/ar";

const STAGE_ICONS: LucideIcon[] = [LogIn, ArrowDownToLine, ClipboardList, Search];

export function JourneyRoadmap() {
  return (
    <Reveal className="mt-6 sm:mt-8">
      <div className="relative rounded-2xl border border-cyan-400/15 bg-gradient-to-l from-cyan-500/[0.04] via-[#060a12]/60 to-fuchsia-500/[0.04] p-5 sm:p-8">
        <div className="pointer-events-none absolute end-4 top-4 opacity-[0.07]" aria-hidden>
          <Image src="/assets/logo-3d.webp" alt="" width={120} height={120} className="object-contain" />
        </div>

        <ol className="relative flex flex-col gap-0 sm:flex-row sm:items-stretch sm:justify-between sm:gap-3">
          <div
            className="pointer-events-none absolute start-5 top-3 bottom-3 hidden w-px bg-gradient-to-b from-cyan-400/35 via-cyan-400/15 to-fuchsia-500/25 sm:hidden"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-[8%] top-8 hidden h-px bg-gradient-to-l from-fuchsia-500/25 via-cyan-400/30 to-cyan-400/20 sm:block"
            aria-hidden
          />

          {journey.stages.map((stage, index) => {
            const Icon = STAGE_ICONS[index] ?? LogIn;
            const isLast = index === journey.stages.length - 1;

            return (
              <li
                key={stage.title}
                className="relative flex flex-1 flex-row items-start gap-4 py-3 sm:flex-col sm:items-center sm:px-2 sm:py-0 sm:text-center"
              >
                {!isLast ? (
                  <span
                    className="absolute start-[19px] top-12 bottom-0 w-px bg-gradient-to-b from-cyan-400/30 to-transparent sm:hidden"
                    aria-hidden
                  />
                ) : null}

                <span className="relative z-[1] flex flex-col items-center gap-2">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-b from-cyan-500/15 to-[#030508] shadow-[0_0_20px_rgba(34,211,238,0.1)] sm:size-12">
                    <Icon className="h-5 w-5 text-cyan-300" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="font-[family-name:var(--font-orbitron)] text-[10px] font-bold text-cyan-400/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>

                <div className="min-w-0 flex-1 pb-2 sm:flex-none sm:pb-0">
                  <h3 className="text-sm font-bold text-cyan-50 sm:text-base">{stage.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-cyan-100/55 sm:mt-1.5 sm:text-sm">
                    {stage.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/12 bg-[#030508]/80 px-4 py-3">
          <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-md">
            <Image src="/assets/logo.png" alt="" fill className="object-contain" sizes="24px" />
          </span>
          <p className="text-xs font-medium text-cyan-300/70 sm:text-sm">{journey.inlineCta}</p>
        </div>
      </div>
    </Reveal>
  );
}
