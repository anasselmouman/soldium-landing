"use client";

type HeroAtmosphereProps = {
  className?: string;
};

export function HeroAtmosphere({ className = "" }: HeroAtmosphereProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_42%_38%,rgba(34,211,238,0.08),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_78%_72%,rgba(232,121,249,0.07),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_88%_78%_at_50%_48%,transparent_35%,rgba(3,5,8,0.65)_100%)]" />
    </div>
  );
}
