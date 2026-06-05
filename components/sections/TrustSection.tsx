import { trust } from "@/lib/content/ar";
import { TrustBotPathVisual } from "@/components/visual/TrustBotPathVisual";
import { TrustAssurances } from "@/components/trust/TrustAssurances";
import { SectionMomentum } from "@/components/conversion/SectionMomentum";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/ui/SectionShell";
import { sectionGap, sectionPad } from "@/lib/ui/sectionSpacing";

export function TrustSection() {
  return (
    <SectionShell id={trust.id} divider="top" tone="trust">
      <div className={`mx-auto max-w-7xl px-6 ${sectionPad.standard}`}>
        <SectionHeader
          label={trust.chapter}
          leadIn={trust.leadIn}
          title={trust.title}
          subtitle={trust.subtitle}
        />

        <TrustBotPathVisual />

        <div className={sectionGap.afterHeader}>
          <TrustAssurances />
        </div>

        <SectionMomentum {...trust.momentum} />
      </div>
    </SectionShell>
  );
}
