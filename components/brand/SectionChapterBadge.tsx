import { BrandMark } from "./BrandMark";

type SectionChapterBadgeProps = {
  chapter: string;
  showBrand?: boolean;
  accent?: "cyan" | "amber" | "fuchsia" | "blue";
};

const accentRing: Record<NonNullable<SectionChapterBadgeProps["accent"]>, string> = {
  cyan: "border-cyan-400/35 from-cyan-500/20 to-transparent",
  amber: "border-amber-400/30 from-amber-500/15 to-transparent",
  fuchsia: "border-fuchsia-400/35 from-fuchsia-500/18 to-transparent",
  blue: "border-blue-400/30 from-blue-500/15 to-transparent",
};

export function SectionChapterBadge({
  chapter,
  showBrand = true,
  accent = "cyan",
}: SectionChapterBadgeProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      {showBrand ? (
        <BrandMark variant="inline" showWordmark={false} className="scale-90" />
      ) : null}
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-full border bg-gradient-to-b ${accentRing[accent]} font-[family-name:var(--font-orbitron)] text-xs font-bold tracking-widest text-cyan-200/90 shadow-[0_0_24px_rgba(34,211,238,0.08)]`}
      >
        {chapter}
      </div>
    </div>
  );
}
