import Link from "next/link";
import { conversion } from "@/lib/content/ar";
import { TELEGRAM_BOT_URL } from "@/lib/constants";

type TelegramCtaProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "soft" | "nav" | "sticky";
  showEase?: boolean;
  className?: string;
  href?: string;
  /** Column alignment for hero desktop stack */
  stackAlign?: "center" | "stretch";
};

const secondaryStyles = `
  inline-flex items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/8 px-6 py-3
  text-sm font-semibold text-cyan-100/85 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/12
`;

const variants = {
  primary: `
    group relative inline-flex items-center justify-center overflow-hidden rounded-xl px-9 py-4 text-base font-bold
    shadow-[0_0_40px_rgba(34,211,238,0.18)] transition-transform hover:scale-[1.02] active:scale-[0.98] sm:text-lg relative
  `,
  secondary: secondaryStyles,
  soft: secondaryStyles,
  nav: `
    inline-flex items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/8 px-4 py-2
    text-sm font-semibold text-cyan-100/85 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/12
  `,
  sticky: secondaryStyles,
} as const;

export function TelegramCta({
  children,
  variant = "primary",
  showEase = false,
  className = "",
  href = TELEGRAM_BOT_URL,
  stackAlign = "center",
}: TelegramCtaProps) {
  const isPrimary = variant === "primary";
  const resolvedVariant =
    variant === "soft" || variant === "sticky" ? "secondary" : variant;
  const isStretch = stackAlign === "stretch";

  return (
    <div
      className={`flex flex-col gap-2 ${isStretch ? "items-stretch" : "items-center"} ${className}`}
    >
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${variants[resolvedVariant]} ${isPrimary ? (isStretch ? "w-full" : "w-full sm:w-auto") : ""}`}
      >
        {isPrimary ? (
          <>
            <span className="absolute inset-0 bg-gradient-to-l from-cyan-500 via-blue-600 to-fuchsia-500 opacity-95 transition-opacity group-hover:opacity-100" />
            <span className="absolute inset-[1px] rounded-[11px] bg-[#050810]/90" />
            <span className="relative z-10 text-white">{children}</span>
          </>
        ) : (
          children
        )}
      </Link>
      {showEase ? (
        <p
          className={`text-xs text-cyan-400/50 ${isStretch ? "w-full text-start" : "text-center"}`}
        >
          {conversion.ease}
        </p>
      ) : null}
    </div>
  );
}
