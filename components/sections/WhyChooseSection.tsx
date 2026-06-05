import { whyChoose } from "@/lib/content/whyChoose";
import { CatalogBreadthNote } from "@/components/ui/CatalogBreadthNote";
import { SectionMomentum } from "@/components/conversion/SectionMomentum";
import { WhyChooseStats } from "@/components/visual/WhyChooseStats";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/ui/SectionShell";
import { sectionGap, sectionPad } from "@/lib/ui/sectionSpacing";

export function WhyChooseSection() {
  return (
    <SectionShell id={whyChoose.id} divider="top" tone="stats">
      <div className={`mx-auto max-w-7xl px-6 ${sectionPad.compact}`}>
        <SectionHeader
          label={whyChoose.chapter}
          title={whyChoose.title}
          subtitle={whyChoose.subtitle}
          chapterAccent="cyan"
        />

        <div className={sectionGap.afterHeader}>
          <WhyChooseStats />
          <CatalogBreadthNote variant="short" className="mt-5" />
        </div>

        <SectionMomentum {...whyChoose.momentum} />
      </div>
    </SectionShell>
  );
}
