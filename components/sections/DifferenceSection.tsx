import { difference } from "@/lib/content/ar";
import { DifferencePathContrast } from "@/components/difference/DifferencePathContrast";
import { SectionMomentum } from "@/components/conversion/SectionMomentum";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/ui/SectionShell";
import { sectionGap, sectionPad } from "@/lib/ui/sectionSpacing";

export function DifferenceSection() {
  return (
    <SectionShell id={difference.id} divider="top" tone="difference">
      <div className={`mx-auto max-w-7xl px-6 ${sectionPad.standard}`}>
        <SectionHeader
          label={difference.chapter}
          leadIn={difference.leadIn}
          title={difference.title}
          subtitle={difference.subtitle}
          chapterAccent="fuchsia"
        />

        <DifferencePathContrast className={sectionGap.afterHeader} />

        <SectionMomentum {...difference.momentum} />
      </div>
    </SectionShell>
  );
}
