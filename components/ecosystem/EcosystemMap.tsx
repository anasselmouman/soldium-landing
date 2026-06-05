"use client";

import {
  Activity,
  ChevronLeft,
  Globe,
  MessageCircle,
  Share2,
  Tags,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { ecosystem } from "@/lib/content/ar";

type CapabilityId = (typeof ecosystem.capabilities)[number]["id"];

const ICONS: Record<CapabilityId, LucideIcon> = {
  telegram: MessageCircle,
  wholesale: Tags,
  geo: Globe,
  execution: Zap,
  tracking: Activity,
  payments: Wallet,
  referral: Share2,
};

const HUB_ID: CapabilityId = "telegram";

const SATELLITE_IDS: CapabilityId[] = [
  "payments",
  "wholesale",
  "geo",
  "execution",
  "tracking",
  "referral",
];

function getCapability(id: CapabilityId) {
  return ecosystem.capabilities.find((c) => c.id === id)!;
}

function capabilityButtonClass(isSelected: boolean, isConnected: boolean) {
  const base =
    "w-full rounded-2xl border text-start transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400";

  if (isSelected) {
    return `${base} border-cyan-400/45 bg-cyan-500/12 shadow-[0_0_28px_rgba(34,211,238,0.12)]`;
  }
  if (isConnected) {
    return `${base} border-fuchsia-400/28 bg-fuchsia-500/6 hover:border-fuchsia-400/38`;
  }
  return `${base} border-cyan-400/14 bg-[#060a12]/80 hover:border-cyan-400/28 hover:bg-cyan-500/5`;
}

type EcosystemDetailPanelProps = {
  selectedId: CapabilityId;
  selected: (typeof ecosystem.capabilities)[number];
  connectedCapabilities: (typeof ecosystem.capabilities)[number][];
  onSelect: (id: CapabilityId) => void;
};

function EcosystemDetailPanel({
  selectedId,
  selected,
  connectedCapabilities,
  onSelect,
}: EcosystemDetailPanelProps) {
  const Icon = ICONS[selectedId];

  return (
    <article
      className="rounded-2xl border border-cyan-400/20 bg-gradient-to-l from-cyan-500/6 via-[#060a12]/40 to-transparent p-6 sm:p-8 lg:min-h-[320px]"
      aria-live="polite"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
          <Icon className="h-5 w-5 text-cyan-300" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-wide text-cyan-400/70">{selected.role}</p>
          <h3 className="mt-1 text-xl font-bold text-cyan-50 sm:text-2xl">{selected.title}</h3>
        </div>
      </div>

      <p className="mt-5 leading-relaxed text-cyan-100/72">{selected.description}</p>

      {connectedCapabilities.length > 0 ? (
        <div className="mt-6 border-t border-cyan-400/10 pt-5">
          <p className="mb-3 text-xs font-semibold tracking-wide text-cyan-400/60">
            {ecosystem.map.integratesWith}
          </p>
          <div className="flex flex-wrap gap-2">
            {connectedCapabilities.map((cap) => {
              const CapIcon = ICONS[cap.id as CapabilityId];
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => onSelect(cap.id as CapabilityId)}
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-cyan-100/75 transition-colors hover:border-cyan-400/35 hover:bg-cyan-500/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <CapIcon className="h-3 w-3 text-cyan-400/80" strokeWidth={2} aria-hidden />
                  {cap.title}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </article>
  );
}

type CapabilityTileProps = {
  id: CapabilityId;
  variant: "hub" | "satellite";
  isSelected: boolean;
  isConnected: boolean;
  onSelect: (id: CapabilityId) => void;
};

function CapabilityTile({ id, variant, isSelected, isConnected, onSelect }: CapabilityTileProps) {
  const cap = getCapability(id);
  const Icon = ICONS[id];

  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`${capabilityButtonClass(isSelected, isConnected)} ${
        variant === "hub" ? "p-4 sm:p-5" : "p-3.5 sm:p-4"
      }`}
      aria-pressed={isSelected}
      aria-label={cap.title}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex shrink-0 items-center justify-center rounded-full border ${
            variant === "hub" ? "h-11 w-11" : "h-9 w-9"
          } ${
            isSelected
              ? "border-cyan-400/50 bg-cyan-400/15"
              : "border-cyan-400/20 bg-cyan-400/5"
          }`}
        >
          <Icon
            className={`text-cyan-300 ${variant === "hub" ? "h-5 w-5" : "h-4 w-4"}`}
            strokeWidth={1.75}
            aria-hidden
          />
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block font-bold leading-snug text-cyan-50 ${
              variant === "hub" ? "text-base sm:text-lg" : "text-sm"
            }`}
          >
            {cap.title}
          </span>
          <span className="mt-0.5 block text-xs font-medium text-cyan-400/65">{cap.role}</span>
        </span>
      </div>
    </button>
  );
}

export function EcosystemMap() {
  const [selectedId, setSelectedId] = useState<CapabilityId>(HUB_ID);

  const selected = useMemo(
    () => ecosystem.capabilities.find((c) => c.id === selectedId)!,
    [selectedId],
  );

  const connectedCapabilities = useMemo(
    () => selected.connects.map((id) => getCapability(id as CapabilityId)),
    [selected],
  );

  const handleSelect = useCallback((id: CapabilityId) => {
    setSelectedId(id);
  }, []);

  const isConnectedToSelected = useCallback(
    (id: CapabilityId) =>
      id !== selectedId && (selected.connects as readonly string[]).includes(id),
    [selected, selectedId],
  );

  return (
    <div className="flex flex-col gap-6 lg:gap-0">
      <p className="mx-auto max-w-2xl text-center text-base leading-relaxed text-cyan-100/60 sm:text-lg lg:hidden">
        {ecosystem.thesis}
      </p>

      {/* Desktop — structured selector + detail */}
      <div className="hidden lg:grid lg:grid-cols-2 lg:items-start lg:gap-10 xl:gap-12">
        <div className="flex flex-col gap-5">
          <p className="text-base leading-relaxed text-cyan-100/60">{ecosystem.thesis}</p>

          <div className="rounded-2xl border border-cyan-400/12 bg-white/[0.02] p-4 sm:p-5">
            <p className="mb-3 text-xs font-semibold tracking-wide text-cyan-400/55">
              {ecosystem.map.hubLabel}
            </p>
            <CapabilityTile
              id={HUB_ID}
              variant="hub"
              isSelected={selectedId === HUB_ID}
              isConnected={false}
              onSelect={handleSelect}
            />
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold tracking-wide text-cyan-400/55">
              {ecosystem.map.flowLabel}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {SATELLITE_IDS.map((id) => (
                <CapabilityTile
                  key={id}
                  id={id}
                  variant="satellite"
                  isSelected={selectedId === id}
                  isConnected={isConnectedToSelected(id)}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-cyan-400/10 bg-[#060a12]/60 px-3 py-3"
            aria-label={ecosystem.map.flowLabel}
          >
            {ecosystem.flowSequence.map((id, index) => {
              const cap = getCapability(id);
              const isSelected = selectedId === id;
              const isLast = index === ecosystem.flowSequence.length - 1;

              return (
                <span key={id} className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleSelect(id)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                      isSelected
                        ? "bg-cyan-500/15 text-cyan-100"
                        : "text-cyan-400/55 hover:bg-white/[0.04] hover:text-cyan-200/80"
                    }`}
                    aria-pressed={isSelected}
                  >
                    {cap.title}
                  </button>
                  {!isLast ? (
                    <ChevronLeft className="h-3 w-3 shrink-0 text-cyan-400/25" aria-hidden />
                  ) : null}
                </span>
              );
            })}
          </div>

          <p className="text-xs text-cyan-400/45">{ecosystem.map.selectHint}</p>
        </div>

        <div className="lg:sticky lg:top-24">
          <EcosystemDetailPanel
            selectedId={selectedId}
            selected={selected}
            connectedCapabilities={connectedCapabilities}
            onSelect={handleSelect}
          />
        </div>
      </div>

      {/* Mobile — connected flow chain */}
      <div className="lg:hidden">
        <p className="mb-4 text-center text-xs font-medium text-cyan-400/60">
          {ecosystem.map.flowLabel}
        </p>
        <ol className="relative flex flex-col gap-0">
          {ecosystem.flowSequence.map((id, index) => {
            const cap = getCapability(id);
            const Icon = ICONS[id];
            const isSelected = selectedId === id;
            const isLast = index === ecosystem.flowSequence.length - 1;

            return (
              <li key={id} className="relative flex gap-4">
                {!isLast ? (
                  <span
                    className="absolute start-[19px] top-10 bottom-0 w-px bg-gradient-to-b from-cyan-400/40 to-cyan-400/10"
                    aria-hidden
                  />
                ) : null}
                <button
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`relative z-10 mb-3 flex w-full items-start gap-3 rounded-xl border p-4 text-start transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    isSelected
                      ? "border-cyan-400/40 bg-cyan-500/10"
                      : "border-cyan-400/12 bg-white/[0.02]"
                  }`}
                  aria-pressed={isSelected}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-cyan-400/40 bg-cyan-400/15"
                        : "border-cyan-400/20 bg-cyan-400/5"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-cyan-300" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-cyan-50">{cap.title}</p>
                    <p className="mt-0.5 text-xs text-cyan-400/60">{cap.role}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 pe-4 text-center text-xs text-fuchsia-400/50">
          ↩ {getCapability("referral").title} → {getCapability("payments").title} — حلقة مغلقة
        </p>

        <div className="mt-6">
          <EcosystemDetailPanel
            selectedId={selectedId}
            selected={selected}
            connectedCapabilities={connectedCapabilities}
            onSelect={handleSelect}
          />
        </div>
      </div>
    </div>
  );
}
