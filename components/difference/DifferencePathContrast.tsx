"use client";

import {
  ArrowLeft,
  Clock,
  EyeOff,
  Layers,
  LayoutGrid,
  Scale,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { difference } from "@/lib/content/ar";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

type ContrastId = (typeof difference.contrasts)[number]["id"];

const CONTRAST_ICONS: Record<ContrastId, LucideIcon> = {
  chain: Layers,
  hours: Clock,
  visibility: EyeOff,
  tools: LayoutGrid,
};

const BROKER_STEPS = 4;
const ECOSYSTEM_STEPS = 4;

function PathForkHeader() {
  return (
    <Reveal delay={0.04}>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div className="rounded-2xl border border-dashed border-amber-500/25 bg-amber-500/[0.04] px-4 py-4 sm:px-5 sm:py-5">
          <p className="text-xs font-semibold tracking-wide text-amber-200/70">
            {difference.paths.broker}
          </p>
          <div
            className="mt-4 flex items-center justify-between gap-2"
            aria-hidden
          >
            {Array.from({ length: BROKER_STEPS }).map((_, i) => (
              <span key={i} className="flex flex-1 items-center gap-2">
                <span className="mx-auto h-2.5 w-2.5 shrink-0 rounded-full border border-amber-400/40 bg-amber-500/10" />
                {i < BROKER_STEPS - 1 ? (
                  <span className="h-px min-w-2 flex-1 border-t border-dashed border-amber-400/25" />
                ) : null}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-cyan-100/45">
            خطوات منفصلة — بلا اتصال بينها
          </p>
        </div>

        <div className="rounded-2xl border border-fuchsia-500/30 bg-gradient-to-l from-fuchsia-500/10 to-cyan-500/5 px-4 py-4 sm:px-5 sm:py-5">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-fuchsia-200/85">
            <span className="relative h-5 w-5 shrink-0 overflow-hidden rounded-md border border-cyan-400/30">
              <Image src="/assets/logo.png" alt="" fill className="object-contain p-0.5" sizes="20px" />
            </span>
            {difference.paths.ecosystem}
          </p>
          <div
            className="mt-4 flex items-center justify-between gap-1"
            aria-hidden
          >
            {Array.from({ length: ECOSYSTEM_STEPS }).map((_, i) => (
              <span key={i} className="flex flex-1 items-center">
                <span className="mx-auto h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-l from-cyan-400 to-fuchsia-400 shadow-[0_0_8px_rgba(34,211,238,0.35)]" />
                {i < ECOSYSTEM_STEPS - 1 ? (
                  <span className="h-0.5 min-w-2 flex-1 bg-gradient-to-l from-cyan-400/50 to-fuchsia-400/50" />
                ) : null}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-cyan-100/65">
            مسار واحد متصل — من الشحن إلى الإحالة
          </p>
        </div>
      </div>
    </Reveal>
  );
}

function ContrastPivotCell({
  id,
  ordinary,
  soldium,
  index,
}: {
  id: ContrastId;
  ordinary: string;
  soldium: string;
  index: number;
}) {
  const Icon = CONTRAST_ICONS[id];

  return (
    <article className="flex h-full flex-col rounded-2xl border border-cyan-400/14 bg-[#060a12]/80 overflow-hidden">
      <div className="flex items-center gap-2 border-b border-cyan-400/10 px-4 py-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/5">
          <Icon className="h-4 w-4 text-cyan-300/90" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="text-[10px] font-semibold tracking-widest text-cyan-400/55">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:flex-row sm:items-stretch sm:gap-2 sm:p-4">
        <div className="flex flex-1 flex-col rounded-xl border border-dashed border-amber-500/20 bg-amber-500/[0.03] p-3 sm:pe-2">
          <p className="mb-1.5 text-[10px] font-semibold text-amber-200/55">
            {difference.paths.broker}
          </p>
          <p className="text-sm leading-relaxed text-cyan-100/55">{ordinary}</p>
        </div>

        <div
          className="flex shrink-0 items-center justify-center text-cyan-400/35 sm:flex-col sm:px-1"
          aria-hidden
        >
          <ArrowLeft className="h-4 w-4 rotate-90 sm:rotate-0" />
        </div>

        <div className="flex flex-1 flex-col rounded-xl border border-fuchsia-500/25 border-s-2 border-s-fuchsia-400/50 bg-fuchsia-500/[0.05] p-3 sm:ps-3">
          <p className="mb-1.5 text-[10px] font-semibold text-fuchsia-200/75">
            {difference.paths.ecosystem}
          </p>
          <p className="text-sm font-semibold leading-relaxed text-cyan-50">{soldium}</p>
        </div>
      </div>
    </article>
  );
}

function DifferenceVerdict() {
  return (
    <Reveal delay={0.14}>
      <article className="relative overflow-hidden rounded-2xl border border-fuchsia-500/35 bg-gradient-to-l from-fuchsia-500/12 via-[#060a12]/90 to-cyan-500/8 p-6 sm:p-8">
        <div
          className="pointer-events-none absolute -start-20 top-0 h-32 w-32 rounded-full bg-fuchsia-500/15 blur-3xl"
          aria-hidden
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-fuchsia-400/35 bg-fuchsia-500/15">
            <Scale className="h-5 w-5 text-fuchsia-200" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-xl font-bold text-cyan-50 sm:text-2xl">
              {difference.guide.title}
            </h3>
            <p className="mt-3 leading-relaxed text-cyan-100/75">{difference.guide.body}</p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

type DifferencePathContrastProps = {
  className?: string;
};

export function DifferencePathContrast({ className = "" }: DifferencePathContrastProps) {
  return (
    <div className={`flex flex-col gap-6 sm:gap-8 ${className}`}>
      <PathForkHeader />

      <Stagger as="div" className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {difference.contrasts.map((row, index) => (
          <StaggerItem key={row.id}>
            <ContrastPivotCell
              id={row.id}
              ordinary={row.ordinary}
              soldium={row.soldium}
              index={index}
            />
          </StaggerItem>
        ))}
      </Stagger>

      <DifferenceVerdict />
    </div>
  );
}
