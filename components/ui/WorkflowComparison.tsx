"use client";

import {
  Clock,
  Eye,
  EyeOff,
  Layers,
  Link2,
  type LucideIcon,
  TrendingDown,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";

export type WorkflowComparisonRow = {
  traditional: string;
  soldium: string;
};

const ROW_VISUALS: { traditional: LucideIcon; soldium: LucideIcon }[] = [
  { traditional: TrendingDown, soldium: Link2 },
  { traditional: EyeOff, soldium: Eye },
  { traditional: Layers, soldium: Zap },
  { traditional: Clock, soldium: Zap },
];

type WorkflowComparisonProps = {
  columns: {
    traditional: string;
    soldium: string;
  };
  rows: readonly WorkflowComparisonRow[];
  className?: string;
};

export function WorkflowComparison({
  columns,
  rows,
  className = "",
}: WorkflowComparisonProps) {
  return (
    <div className={className}>
      <Reveal delay={0.04}>
        <div
          className="hidden gap-4 border-b border-cyan-400/15 pb-4 sm:grid sm:grid-cols-2 sm:gap-6"
          aria-label="عناوين المقارنة"
        >
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-200/55">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/5">
              <Layers className="h-3.5 w-3.5 text-amber-300/60" strokeWidth={1.75} aria-hidden />
            </span>
            {columns.traditional}
          </p>
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-cyan-300/90">
            <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg border border-cyan-400/30 bg-cyan-500/10">
              <Image src="/assets/logo.png" alt="" fill className="object-contain p-1" sizes="28px" />
            </span>
            {columns.soldium}
          </p>
        </div>
      </Reveal>

      <div aria-label="مقارنة السوق التقليدي وصولديوم">
        <Stagger as="div" className="mt-0 flex flex-col gap-4 sm:mt-6 sm:gap-5">
        {rows.map((row, index) => {
          const icons = ROW_VISUALS[index] ?? ROW_VISUALS[0];
          const TradIcon = icons.traditional;
          const SoldIcon = icons.soldium;

          return (
          <StaggerItem key={row.traditional}>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-6">
              <article className="rounded-2xl border border-amber-500/15 bg-amber-500/[0.03] p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-2 sm:mb-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/5">
                    <TradIcon className="h-4 w-4 text-amber-300/70" strokeWidth={1.75} aria-hidden />
                  </span>
                  <p className="text-[10px] font-semibold tracking-widest text-amber-200/50 sm:hidden">
                    {columns.traditional}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-cyan-100/55 sm:text-base">
                  {row.traditional}
                </p>
              </article>

              <article className="rounded-2xl border border-cyan-400/22 border-s-2 border-s-cyan-400/40 bg-gradient-to-l from-cyan-500/[0.06] to-fuchsia-500/[0.04] p-5 shadow-[0_4px_24px_rgba(34,211,238,0.04)] sm:p-6">
                <div className="mb-3 flex items-center gap-2 sm:mb-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10">
                    <SoldIcon className="h-4 w-4 text-cyan-300" strokeWidth={1.75} aria-hidden />
                  </span>
                  <p className="text-[10px] font-semibold tracking-widest text-cyan-300/80 sm:hidden">
                    {columns.soldium}
                  </p>
                </div>
                <p className="text-sm font-medium leading-relaxed text-cyan-50 sm:text-base">
                  {row.soldium}
                </p>
              </article>
            </div>
          </StaggerItem>
          );
        })}
        </Stagger>
      </div>
    </div>
  );
}
