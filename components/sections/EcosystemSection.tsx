import { ecosystem } from "@/lib/content/ar";
import { Reveal } from "@/components/motion/Reveal";
import { EcosystemMap } from "@/components/ecosystem/EcosystemMap";
import { EcosystemFlowRing } from "@/components/visual/EcosystemFlowRing";
import { PlatformIconStrip } from "@/components/visual/PlatformIcon";
import { SectionMomentum } from "@/components/conversion/SectionMomentum";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/ui/SectionShell";
import { sectionGap, sectionPad } from "@/lib/ui/sectionSpacing";

export function EcosystemSection() {
  return (
    <SectionShell id={ecosystem.id} divider="top" tone="ecosystem">
      <div className={`mx-auto max-w-7xl px-6 ${sectionPad.standard}`}>
        <SectionHeader
          label={ecosystem.chapter}
          leadIn={ecosystem.leadIn}
          title={ecosystem.title}
          subtitle={ecosystem.subtitle}
          chapterAccent="blue"
        />

        <div className={`${sectionGap.afterHeader} hidden xl:grid xl:grid-cols-[280px_1fr] xl:gap-8 xl:items-start`}>
          <EcosystemFlowRing />
          <Reveal delay={0.06}>
            <EcosystemMap />
          </Reveal>
        </div>

        <Reveal className={`${sectionGap.afterHeader} xl:hidden`} delay={0.06}>
          <EcosystemMap />
        </Reveal>

        <Reveal className={`${sectionGap.block} border-t border-cyan-400/10 pt-8`} delay={0.1}>
          <p className="mb-5 text-center text-sm font-semibold tracking-wide text-cyan-400/70">
            {ecosystem.platformsHeading}
          </p>
          <PlatformIconStrip platforms={ecosystem.platforms} />
        </Reveal>

        <SectionMomentum {...ecosystem.momentum} />
      </div>
    </SectionShell>
  );
}
