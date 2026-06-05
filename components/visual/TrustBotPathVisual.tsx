"use client";

import Image from "next/image";
import { ArrowLeft, Bot } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const pathSteps = [
  "الرئيسية",
  "الخدمات والأسعار",
  "تأكيد الطلب",
  "حسابي وطلباتي",
  "إربح المال",
] as const;

export function TrustBotPathVisual() {
  return (
    <Reveal delay={0.04} className="mb-6 sm:mb-8">
      <div className="overflow-hidden rounded-2xl border border-cyan-400/15 bg-gradient-to-l from-cyan-500/5 via-[#060a12]/80 to-fuchsia-500/5 p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10">
              <Bot className="h-6 w-6 text-cyan-300" strokeWidth={1.5} aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-cyan-400/70">مسارات حقيقية</p>
              <p className="text-sm font-bold text-cyan-50">كل إجابة مرتبطة بمكان داخل البوت</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1 sm:justify-end">
            {pathSteps.map((step, i) => (
              <span key={step} className="inline-flex items-center gap-1">
                <span className="rounded-lg border border-cyan-400/15 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-cyan-100/70">
                  {step}
                </span>
                {i < pathSteps.length - 1 ? (
                  <ArrowLeft className="h-3 w-3 text-cyan-400/30" aria-hidden />
                ) : null}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-cyan-400/10 pt-4">
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-cyan-400/20">
            <Image src="/assets/logo.png" alt="" fill className="object-contain p-1" sizes="32px" />
          </span>
          <p className="text-xs leading-relaxed text-cyan-100/50">
            واجهة تيليجرام الحية — Living UI: رصيدك وطلباتك وإحالتك في محادثة واحدة.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
