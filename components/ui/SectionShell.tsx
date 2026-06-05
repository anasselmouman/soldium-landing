import { BrandWatermark } from "@/components/brand/BrandWatermark";
import type { SectionTone } from "@/lib/visual/sectionThemes";
import { sectionThemes } from "@/lib/visual/sectionThemes";
import { CyberGrid } from "./CyberGrid";
import { SectionGlow } from "./SectionGlow";

type SectionShellProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  grid?: boolean;
  divider?: "top" | "bottom" | "both" | "none";
  tone?: SectionTone;
  watermark?: boolean;
};

export function SectionShell({
  id,
  children,
  className = "",
  glow = true,
  grid = true,
  divider = "top",
  tone = "default",
  watermark = true,
}: SectionShellProps) {
  const theme = sectionThemes[tone];
  return (
    <section
      id={id}
      className={`relative overflow-hidden bg-[#030508] ${className}`}
    >
      {(divider === "top" || divider === "both") && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-cyan-400/30 to-transparent"
          aria-hidden
        />
      )}
      {(divider === "bottom" || divider === "both") && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-fuchsia-500/20 to-transparent"
          aria-hidden
        />
      )}

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-16 bg-gradient-to-b from-[#030508] via-[#030508]/60 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 bg-gradient-to-t from-[#030508] via-[#030508]/60 to-transparent"
        aria-hidden
      />

      {glow ? <SectionGlow variant={theme.glow} /> : null}
      {grid ? <CyberGrid opacity={theme.gridOpacity} /> : null}
      {watermark ? <BrandWatermark tone={tone} position="end" /> : null}

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-1 opacity-60"
        style={{
          background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)`,
        }}
        aria-hidden
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}
