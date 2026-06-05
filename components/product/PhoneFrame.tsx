"use client";

import type { ReactNode } from "react";

type PhoneFrameProps = {
  children: ReactNode;
  className?: string;
};

export function PhoneFrame({ children, className = "" }: PhoneFrameProps) {
  return (
    <div className={`relative mx-auto w-[min(100%,290px)] ${className}`}>
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-[-12%] inset-y-[-8%] rounded-[3rem] bg-cyan-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative rounded-[2.75rem] border border-cyan-400/25 bg-gradient-to-b from-[#141a24] to-[#0a0e14] p-[10px] shadow-[0_24px_80px_rgba(0,0,0,0.55),0_0_48px_rgba(34,211,238,0.12)]">
        {/* Side keys */}
        <span
          className="absolute -start-[2px] top-[22%] h-10 w-[3px] rounded-s bg-[#1e2633]"
          aria-hidden
        />
        <span
          className="absolute -start-[2px] top-[34%] h-14 w-[3px] rounded-s bg-[#1e2633]"
          aria-hidden
        />

        <div className="relative overflow-hidden rounded-[2.25rem] bg-[#050810]">
          {/* Dynamic island */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center pt-2.5"
            aria-hidden
          >
            <div className="h-[26px] w-[96px] rounded-full bg-black/95 shadow-inner ring-1 ring-white/10" />
          </div>

          {/* Status bar hint */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-11 bg-gradient-to-b from-black/50 to-transparent"
            aria-hidden
          />

          <div className="relative aspect-[9/19.2] w-full">{children}</div>

          {/* Home indicator */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-2 z-20 flex justify-center"
            aria-hidden
          >
            <div className="h-1 w-28 rounded-full bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  );
}
