import Image from "next/image";
import { site } from "@/lib/content/ar";

type BrandMarkProps = {
  variant?: "nav" | "footer" | "hero" | "watermark" | "inline";
  showWordmark?: boolean;
  className?: string;
};

const sizeMap = {
  nav: { box: 36, logo: 28 },
  footer: { box: 44, logo: 34 },
  hero: { box: 56, logo: 44 },
  watermark: { box: 120, logo: 96 },
  inline: { box: 40, logo: 32 },
} as const;

export function BrandMark({
  variant = "inline",
  showWordmark = true,
  className = "",
}: BrandMarkProps) {
  const { box, logo } = sizeMap[variant];
  const isWatermark = variant === "watermark";

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${isWatermark ? "opacity-[var(--brand-opacity,0.06)]" : ""} ${className}`}
      aria-label={site.name}
    >
      <span
        className={`relative shrink-0 overflow-hidden rounded-xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 via-[#060a12] to-fuchsia-500/10 shadow-[0_0_20px_rgba(34,211,238,0.12)] ${
          isWatermark ? "border-cyan-400/10 shadow-none" : ""
        }`}
        style={{ width: box, height: box }}
      >
        <Image
          src="/assets/logo.webp"
          alt=""
          width={logo}
          height={logo}
          className="absolute inset-0 m-auto object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.5)]"
          aria-hidden
        />
      </span>
      {showWordmark && variant !== "watermark" ? (
        <span className="flex flex-col leading-none">
          <span
            className={`font-[family-name:var(--font-orbitron)] font-black tracking-[0.18em] text-transparent bg-gradient-to-l from-cyan-200 via-white to-fuchsia-200 bg-clip-text ${
              variant === "nav" ? "text-sm sm:text-base" : variant === "footer" ? "text-base" : "text-lg"
            }`}
          >
            {site.nameEn}
          </span>
          {variant !== "nav" ? (
            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-cyan-400/55">
              {site.name}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
