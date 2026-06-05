import Link from "next/link";
import { TELEGRAM_BOT_URL } from "@/lib/constants";

type NeonButtonProps = {
  children: React.ReactNode;
  href?: string;
  size?: "md" | "lg";
  className?: string;
};

export function NeonButton({
  children,
  href = TELEGRAM_BOT_URL,
  size = "md",
  className = "",
}: NeonButtonProps) {
  const sizeClass =
    size === "lg"
      ? "px-10 py-5 text-lg"
      : "px-8 py-4 text-base";

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group relative inline-flex items-center justify-center overflow-hidden rounded-2xl font-semibold
        ${sizeClass}
        ${className}
      `}
    >
      <span className="absolute inset-0 rounded-2xl bg-gradient-to-l from-cyan-500 via-blue-600 to-fuchsia-500 opacity-90 transition-opacity group-hover:opacity-100" />
      <span className="absolute inset-[1px] rounded-[15px] bg-[#060a12]/92 backdrop-blur-sm transition-colors group-hover:bg-[#060a12]/80" />
      <span className="relative z-10 bg-gradient-to-l from-cyan-200 via-white to-fuchsia-200 bg-clip-text text-transparent">
        {children}
      </span>
    </Link>
  );
}
