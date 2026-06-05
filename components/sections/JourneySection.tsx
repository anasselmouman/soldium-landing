import { journey } from "@/lib/content/ar";
import { SectionMomentum } from "@/components/conversion/SectionMomentum";
import { JourneyRoadmap } from "@/components/visual/JourneyRoadmap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/ui/SectionShell";
import { sectionPad } from "@/lib/ui/sectionSpacing";

export function JourneySection() {
  return (
    <SectionShell id={journey.id} divider="top" tone="journey">
      <div className={`mx-auto max-w-7xl px-6 ${sectionPad.compact}`}>
        <SectionHeader
          label={journey.chapter}
          leadIn={journey.leadIn}
          title={journey.title}
          subtitle={journey.subtitle}
        />

        <JourneyRoadmap />

        <SectionMomentum {...journey.momentum} />
      </div>
    </SectionShell>
  );
}
