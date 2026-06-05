import type { ReactNode } from "react";
import { CatalogBreadthNote } from "@/components/ui/CatalogBreadthNote";

type PlatformId =
  | "instagram"
  | "facebook"
  | "tiktok"
  | "telegram"
  | "x"
  | "youtube";

const platformMeta: Record<
  PlatformId,
  { label: string; gradient: string; icon: ReactNode }
> = {
  instagram: {
    label: "Instagram",
    gradient: "from-[#f09433] via-[#e6683c] to-[#bc1888]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.97.24 2.43.403a4.92 4.92 0 0 1 1.75 1.14 4.92 4.92 0 0 1 1.14 1.75c.163.46.349 1.26.403 2.43.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.403 2.43a4.92 4.92 0 0 1-1.14 1.75 4.92 4.92 0 0 1-1.75 1.14c-.46.163-1.26.349-2.43.403-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.97-.24-2.43-.403a4.92 4.92 0 0 1-1.75-1.14 4.92 4.92 0 0 1-1.14-1.75c-.163-.46-.349-1.26-.403-2.43C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.054-1.17.24-1.97.403-2.43a4.92 4.92 0 0 1 1.14-1.75 4.92 4.92 0 0 1 1.75-1.14c.46-.163 1.26-.349 2.43-.403C8.416 2.175 8.796 2.163 12 2.163M12 0C8.741 0 8.333.014 7.053.072 5.775.132 4.905.333 4.14.63a6.87 6.87 0 0 0-2.51 1.64A6.87 6.87 0 0 0 .63 4.14C.333 4.905.132 5.775.072 7.053.014 8.333 0 8.741 0 12c0 3.259.014 3.667.072 4.947.06 1.277.261 2.148.558 2.913a6.87 6.87 0 0 0 1.64 2.51 6.87 6.87 0 0 0 2.51 1.64c.765.297 1.636.498 2.913.558C8.333 23.986 8.741 24 12 24c3.259 0 3.667-.014 4.947-.072 1.277-.06 2.148-.261 2.913-.558a6.87 6.87 0 0 0 2.51-1.64 6.87 6.87 0 0 0 1.64-2.51c.297-.765.498-1.636.558-2.913.058-1.28.072-1.688.072-4.947 0-3.259-.014-3.667-.072-4.947-.06-1.277-.261-2.148-.558-2.913a6.87 6.87 0 0 0-1.64-2.51A6.87 6.87 0 0 0 19.86.63c-.765-.297-1.636-.498-2.913-.558C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  facebook: {
    label: "Facebook",
    gradient: "from-[#1877f2] to-[#0d5dbf]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  tiktok: {
    label: "TikTok",
    gradient: "from-[#00f2ea] to-[#ff0050]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.89 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.77 1.52V6.76a4.85 4.85 0 0 1-1-.07z" />
      </svg>
    ),
  },
  telegram: {
    label: "Telegram",
    gradient: "from-[#2aabee] to-[#229ed9]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  x: {
    label: "X",
    gradient: "from-zinc-200 to-zinc-500",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  youtube: {
    label: "YouTube",
    gradient: "from-[#ff0000] to-[#cc0000]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
};

const nameToId: Record<string, PlatformId> = {
  إنستغرام: "instagram",
  فيسبوك: "facebook",
  "تيك توك": "tiktok",
  تيليجرام: "telegram",
  X: "x",
  يوتيوب: "youtube",
};

type PlatformIconProps = {
  name: string;
  services?: string;
  size?: "sm" | "md";
  className?: string;
};

export function PlatformIcon({ name, services, size = "md", className = "" }: PlatformIconProps) {
  const id = nameToId[name] ?? "telegram";
  const meta = platformMeta[id];
  const isSm = size === "sm";

  return (
    <article
      className={`group flex flex-col items-center gap-3 rounded-2xl border border-cyan-400/12 bg-[#060a12]/80 p-4 text-center transition-all duration-300 hover:border-cyan-400/28 hover:bg-cyan-500/5 hover:shadow-[0_8px_32px_rgba(34,211,238,0.08)] ${className}`}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg ${meta.gradient} ${
          isSm ? "h-11 w-11" : "h-14 w-14"
        }`}
      >
        {meta.icon}
      </span>
      <div className="min-w-0">
        <h4 className={`font-bold text-cyan-50 ${isSm ? "text-sm" : "text-base"}`}>{name}</h4>
        {services ? (
          <p className="mt-1 text-xs leading-relaxed text-cyan-100/50">{services}</p>
        ) : null}
      </div>
    </article>
  );
}

export function PlatformIconStrip({
  platforms,
  className = "",
  showFootnote = true,
}: {
  platforms: readonly { name: string; services: string }[];
  className?: string;
  showFootnote?: boolean;
}) {
  return (
    <div className={className}>
      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
        role="list"
        aria-label="منصات التواصل المدعومة"
      >
        {platforms.map((p) => (
          <div key={p.name} role="listitem">
            <PlatformIcon name={p.name} services={p.services} size="sm" />
          </div>
        ))}
      </div>
      {showFootnote ? <CatalogBreadthNote variant="platforms" className="mt-5" /> : null}
    </div>
  );
}
