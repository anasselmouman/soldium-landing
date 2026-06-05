import Image from "next/image";
import type { SectionTone } from "@/lib/visual/sectionThemes";
import { sectionThemes } from "@/lib/visual/sectionThemes";

type BrandWatermarkProps = {
  tone?: SectionTone;
  position?: "end" | "start" | "center";
  className?: string;
};

export function BrandWatermark({
  tone = "default",
  position = "end",
  className = "",
}: BrandWatermarkProps) {
  const theme = sectionThemes[tone];
  const positionClass =
    position === "end"
      ? "end-[-8%] top-[12%]"
      : position === "start"
        ? "start-[-10%] bottom-[8%]"
        : "start-1/2 top-[20%] -translate-x-1/2";

  return (
    <div
      className={`pointer-events-none absolute z-[2] ${positionClass} ${className}`}
      aria-hidden
    >
      <div
        className="relative h-[min(420px,55vw)] w-[min(420px,55vw)]"
        style={{ opacity: theme.watermarkOpacity }}
      >
        <Image
          src="/assets/logo-3d.webp"
          alt=""
          fill
          className="object-contain object-center"
          sizes="420px"
          priority={false}
        />
        <div
          className="absolute inset-0 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${theme.accentMuted}, transparent 65%)`,
          }}
        />
      </div>
    </div>
  );
}
