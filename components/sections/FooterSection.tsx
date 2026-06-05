"use client";

import { BrandMark } from "@/components/brand/BrandMark";
import { OfficialChannels } from "@/components/brand/OfficialChannels";
import { Reveal } from "@/components/motion/Reveal";
import { footer } from "@/lib/content/ar";

export function FooterSection() {
  return (
    <footer className="relative border-t border-cyan-400/10 bg-[#020406]">
      <Reveal variant="fadeUp" duration={0.6}>
        <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="text-center sm:text-start">
              <BrandMark variant="footer" />
              <p className="mt-3 text-sm text-cyan-100/60">{footer.tagline}</p>
            </div>

            <OfficialChannels
              variant="footer"
              channelsTitle={footer.channelsTitle}
              className="lg:max-w-xl"
            />
          </div>

          <div
            className="mt-10 h-px w-full bg-gradient-to-l from-transparent via-cyan-400/15 to-transparent"
            aria-hidden
          />

          <p className="mt-6 text-center text-xs text-cyan-400/40 sm:text-start">
            {footer.rights}
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
