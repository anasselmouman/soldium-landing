import { story } from "@/lib/content/ar";
import { SectionMomentum } from "@/components/conversion/SectionMomentum";
import { StoryScenarioVisual } from "@/components/visual/StoryScenarioVisual";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionShell } from "@/components/ui/SectionShell";
import { WorkflowComparison } from "@/components/ui/WorkflowComparison";
import { sectionGap, sectionPad } from "@/lib/ui/sectionSpacing";

export function StorySection() {
  return (
    <SectionShell id={story.id} divider="top" tone="story" watermark={false}>
      <div className={`mx-auto max-w-7xl px-6 ${sectionPad.standard}`}>
        <SectionHeader
          label={story.chapter}
          title={story.title}
          subtitle={story.subtitle}
          chapterAccent="amber"
        />

        <StoryScenarioVisual />

        <WorkflowComparison
          className={sectionGap.afterHeader}
          columns={story.comparison.columns}
          rows={story.comparison.rows}
        />

        <SectionMomentum {...story.momentum} />
      </div>
    </SectionShell>
  );
}
