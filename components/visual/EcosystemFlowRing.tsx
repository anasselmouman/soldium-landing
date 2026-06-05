"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Activity,
  Globe,
  MessageCircle,
  Share2,
  Tags,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ecosystem } from "@/lib/content/ar";
import { useReducedMotion } from "@/components/hero/useReducedMotion";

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

const ringOrder: CapabilityId[] = [
  "payments",
  "wholesale",
  "geo",
  "execution",
  "tracking",
  "referral",
];

export function EcosystemFlowRing({ className = "" }: { className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`relative mx-auto hidden aspect-square w-full max-w-[280px] xl:block ${className}`}
      aria-hidden
    >
      <motion.div
        className="absolute inset-[12%] rounded-full border border-cyan-400/15"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-[6%] rounded-full border border-dashed border-fuchsia-400/12"
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/15 to-fuchsia-500/10 shadow-[0_0_40px_rgba(34,211,238,0.15)]">
          <Image src="/assets/logo.png" alt="" width={40} height={40} className="object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
        </div>
      </div>

      {ringOrder.map((id, i) => {
        const cap = ecosystem.capabilities.find((c) => c.id === id)!;
        const Icon = ICONS[id];
        const angle = (i / ringOrder.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(angle) * 42;
        const y = 50 + Math.sin(angle) * 42;

        return (
          <div
            key={id}
            className="absolute flex flex-col items-center gap-1"
            style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/25 bg-[#060a12] shadow-[0_0_12px_rgba(34,211,238,0.1)]">
              <Icon className="h-3.5 w-3.5 text-cyan-300" strokeWidth={1.75} />
            </span>
            <span className="max-w-[72px] text-center text-[9px] font-semibold leading-tight text-cyan-100/55">
              {cap.title.split(" ")[0]}
            </span>
          </div>
        );
      })}

      <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(34,211,238,0.5)" />
            <stop offset="100%" stopColor="rgba(232,121,249,0.5)" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="url(#flowGrad)"
          strokeWidth="0.5"
          strokeDasharray="3 5"
        />
      </svg>
    </div>
  );
}
