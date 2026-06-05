"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDownToLine,
  Clock,
  Database,
  Download,
  Eye,
  Headphones,
  MessageCircle,
  RotateCcw,
  Search,
  Share2,
  Shield,
  Smartphone,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SurfaceCard } from "@/components/motion/SurfaceCard";
import { useReducedMotion } from "@/components/hero/useReducedMotion";
import { trust } from "@/lib/content/ar";
import { EASE_PREMIUM } from "@/lib/motion";

type AssuranceId = (typeof trust.assurances)[number]["id"];

const ICONS: Record<AssuranceId, LucideIcon> = {
  execution: Zap,
  payments: Shield,
  withdrawal: ArrowDownToLine,
  refunds: RotateCcw,
  transparency: Eye,
  tracking: Search,
  referral: Share2,
  persistence: Database,
  support: Headphones,
  "min-recharge": Wallet,
  "recharge-time": Clock,
  install: Download,
  mobile: Smartphone,
  "support-contact": MessageCircle,
};

function getAssurance(id: AssuranceId) {
  return trust.assurances.find((a) => a.id === id)!;
}

export function TrustAssurances() {
  const [selectedId, setSelectedId] = useState<AssuranceId>("execution");
  const reducedMotion = useReducedMotion();

  const selected = useMemo(
    () => trust.assurances.find((a) => a.id === selectedId)!,
    [selectedId],
  );

  const reinforced = useMemo(
    () =>
      selected.connects.map((id) => getAssurance(id as AssuranceId)),
    [selected],
  );

  const handleSelect = useCallback((id: AssuranceId) => {
    setSelectedId(id);
  }, []);

  return (
    <div className="flex flex-col gap-7">
      <Reveal>
        <p className="mx-auto max-w-2xl text-center text-base leading-relaxed text-cyan-100/60 sm:text-lg">
          {trust.thesis}
        </p>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-6">
        {/* Concern index — system audit list, not FAQ cards */}
        <nav aria-label="الأسئلة الشائعة">
          <p className="mb-3 text-xs font-semibold tracking-wide text-cyan-400/60">
            {trust.labels.concern}
          </p>
          <div className="flex flex-col gap-5">
            {(() => {
              let index = 0;
              return trust.groups.map((group) => (
                <div key={group.id}>
                  <p className="mb-2 text-[11px] font-bold tracking-wide text-fuchsia-400/65">
                    {group.title}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {group.assuranceIds.map((assuranceId) => {
                      const item = getAssurance(assuranceId as AssuranceId);
                      index += 1;
                      const itemIndex = index;
                      const Icon = ICONS[item.id as AssuranceId];
                      const isActive = selectedId === item.id;
                      const isRelated = (selected.connects as readonly string[]).includes(
                        item.id,
                      );

                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleSelect(item.id as AssuranceId)}
                            className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-start transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                              isActive
                                ? "border-cyan-400/40 bg-cyan-500/10"
                                : isRelated
                                  ? "border-fuchsia-400/20 bg-fuchsia-500/5"
                                  : "border-cyan-400/10 bg-white/[0.02] hover:border-cyan-400/25 hover:bg-cyan-500/5"
                            }`}
                            aria-current={isActive ? "true" : undefined}
                          >
                            <span
                              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-[10px] font-bold ${
                                isActive
                                  ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-300"
                                  : "border-cyan-400/15 bg-cyan-400/5 text-cyan-400/70"
                              }`}
                            >
                              {isActive ? (
                                <Icon
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.75}
                                  aria-hidden
                                />
                              ) : (
                                String(itemIndex).padStart(2, "0")
                              )}
                            </span>
                            <span
                              className={`text-sm leading-snug ${
                                isActive ? "font-semibold text-cyan-50" : "text-cyan-100/70"
                              }`}
                            >
                              {item.concern}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ));
            })()}
          </div>
          <p className="mt-4 text-xs text-cyan-400/45">{trust.labels.selectHint}</p>
        </nav>

        {/* Safeguard detail — premium panel */}
        <article
          className="flex flex-col overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-bl from-cyan-500/6 via-transparent to-fuchsia-500/4 p-5 sm:p-6"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedId}
              initial={reducedMotion ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: EASE_PREMIUM }}
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
                  {(() => {
                    const Icon = ICONS[selectedId];
                    return <Icon className="h-5 w-5 text-cyan-300" strokeWidth={1.75} aria-hidden />;
                  })()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-wide text-cyan-400/70">
                    {trust.labels.safeguard}
                  </p>
                  <p className="mt-2 text-lg leading-relaxed text-cyan-50 sm:text-xl">
                    {selected.safeguard}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-cyan-400/10 pt-5">
                <p className="text-xs font-semibold tracking-wide text-fuchsia-400/70">
                  {trust.labels.fact}
                </p>
                <p className="mt-2 font-mono text-sm leading-relaxed text-cyan-100/75 sm:text-base">
                  {selected.fact}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl border border-cyan-400/12 bg-[#060a12]/60 px-4 py-3">
                <span className="mt-0.5 shrink-0 text-[10px] font-bold uppercase tracking-widest text-cyan-400/50">
                  {trust.labels.botPath}
                </span>
                <p className="text-sm leading-relaxed text-cyan-100/65">{selected.botPath}</p>
              </div>

              {reinforced.length > 0 && (
                <div className="mt-5 border-t border-cyan-400/10 pt-4">
                  <p className="mb-3 text-xs font-semibold tracking-wide text-cyan-400/55">
                    {trust.labels.reinforcedBy}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {reinforced.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item.id as AssuranceId)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/15 bg-white/[0.03] px-3 py-1 text-xs text-cyan-100/70 transition-colors hover:border-cyan-400/30 hover:bg-cyan-500/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        {(() => {
                          const Icon = ICONS[item.id as AssuranceId];
                          return (
                            <Icon className="h-3 w-3 text-cyan-400/70" strokeWidth={2} aria-hidden />
                          );
                        })()}
                        {item.concern.replace("؟", "").replace("هل ", "")}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </article>
      </div>

      <Reveal delay={0.08}>
        <SurfaceCard
          as="article"
          className="rounded-2xl border border-fuchsia-500/20 bg-gradient-to-l from-fuchsia-500/8 to-cyan-500/5 p-5 transition-[border-color,box-shadow] duration-500 hover:border-fuchsia-500/30 hover:shadow-[0_8px_40px_rgba(232,121,249,0.08)] sm:p-6"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-cyan-400/25 bg-cyan-500/10">
              <Image src="/assets/logo.png" alt="" fill className="object-contain p-1.5" sizes="40px" />
            </span>
            <h3 className="text-xl font-bold text-cyan-50">{trust.foundation.title}</h3>
          </div>
          <p className="mt-3 max-w-3xl leading-relaxed text-cyan-100/70">
            {trust.foundation.body}
          </p>
          <Stagger as="ul" className="mt-5 grid gap-3 sm:grid-cols-2">
            {trust.foundation.pillars.map((pillar) => (
              <StaggerItem as="li" key={pillar}>
                <span className="relative block pe-2 ps-4 text-sm leading-relaxed text-cyan-100/75 before:absolute before:start-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-fuchsia-400/60 sm:text-base">
                  {pillar}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </SurfaceCard>
      </Reveal>
    </div>
  );
}
