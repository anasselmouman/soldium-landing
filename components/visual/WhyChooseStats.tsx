"use client";

import { Globe, Percent, ShoppingBag, Timer, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { whyChoose } from "@/lib/content/whyChoose";

const STAT_ICONS: Record<string, LucideIcon> = {
  platforms: Globe,
  payments: ShoppingBag,
  orders: Timer,
  referral: Percent,
};

export function WhyChooseStats() {
  return (
    <Reveal>
      <div role="list" aria-label="إحصائيات صولديوم">
        <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {whyChoose.stats.map((stat) => {
            const Icon = STAT_ICONS[stat.id] ?? Globe;

            return (
              <StaggerItem key={stat.id}>
                <div
                  role="listitem"
                  className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-cyan-400/14 bg-gradient-to-b from-cyan-500/[0.06] via-[#030508]/95 to-[#030508]/90 px-4 py-5 text-center transition-all duration-300 hover:border-cyan-400/28 hover:shadow-[0_8px_32px_rgba(34,211,238,0.08)] sm:py-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/8 transition-colors group-hover:border-cyan-400/35 group-hover:bg-cyan-400/12">
                    <Icon className="h-5 w-5 text-cyan-300/90" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="font-[family-name:var(--font-orbitron)] text-2xl font-black leading-none tracking-tight text-transparent sm:text-3xl bg-gradient-to-l from-cyan-300 via-cyan-100 to-fuchsia-300 bg-clip-text">
                    {stat.figure}
                  </span>
                  <span className="text-xs font-medium text-cyan-400/70 sm:text-sm">
                    {stat.label}
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Reveal>
  );
}
