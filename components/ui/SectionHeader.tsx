"use client";

import { SectionChapterBadge } from "@/components/brand/SectionChapterBadge";
import { Reveal } from "@/components/motion/Reveal";

type SectionHeaderProps = {
  label: string;
  title: string;
  subtitle?: string;
  leadIn?: string;
  align?: "center" | "start";
  className?: string;
  showBrandBadge?: boolean;
  chapterAccent?: "cyan" | "amber" | "fuchsia" | "blue";
};

export function SectionHeader({
  label,
  title,
  subtitle,
  leadIn,
  align = "center",
  className = "",
  showBrandBadge = true,
  chapterAccent = "cyan",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-start items-start";

  return (
    <header className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {showBrandBadge ? (
        <Reveal variant="fade" duration={0.5}>
          <SectionChapterBadge chapter={label} accent={chapterAccent} />
        </Reveal>
      ) : (
        <Reveal as="span" variant="fade" duration={0.5}>
          <span className="text-xs font-semibold tracking-[0.35em] text-cyan-400/80">
            {label}
          </span>
        </Reveal>
      )}
      {leadIn ? (
        <Reveal delay={0.06}>
          <p className="max-w-2xl text-base leading-relaxed text-cyan-100/55 sm:text-lg">
            {leadIn}
          </p>
        </Reveal>
      ) : null}
      <Reveal delay={0.1} variant="blur" duration={0.75}>
        <h2 className="text-3xl font-bold leading-tight text-transparent sm:text-4xl lg:text-5xl bg-gradient-to-l from-cyan-200 via-white to-fuchsia-200 bg-clip-text">
          {title}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.16}>
          <p className="max-w-2xl text-base leading-relaxed text-cyan-100/70 sm:text-lg">
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </header>
  );
}
