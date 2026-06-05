type NarrativeBridgeProps = {
  text: string;
  className?: string;
};

export function NarrativeBridge({ text, className = "" }: NarrativeBridgeProps) {
  return (
    <p
      className={`mt-16 max-w-2xl border-t border-cyan-400/10 pt-8 text-base leading-relaxed text-cyan-400/55 sm:mx-auto sm:text-center ${className}`}
    >
      {text}
    </p>
  );
}
