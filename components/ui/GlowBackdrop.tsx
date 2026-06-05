type GlowBackdropProps = {
  className?: string;
  variant?: "hero" | "section" | "cta";
};

export function GlowBackdrop({
  className = "",
  variant = "section",
}: GlowBackdropProps) {
  const sizes =
    variant === "hero"
      ? "h-[min(100vw,600px)] w-[min(100vw,600px)]"
      : variant === "cta"
        ? "h-[min(90vw,500px)] w-[min(90vw,500px)]"
        : "h-[min(80vw,420px)] w-[min(80vw,420px)]";

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className={`absolute left-1/2 top-1/2 ${sizes} -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[100px]`}
      />
      <div
        className={`absolute left-[35%] top-[40%] ${sizes} -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[90px]`}
      />
      <div
        className={`absolute left-[65%] top-[55%] ${sizes} -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/10 blur-[85px]`}
      />
    </div>
  );
}
