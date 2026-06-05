import { MoreHorizontal } from "lucide-react";
import { catalogBreadth } from "@/lib/content/ar";

type CatalogBreadthVariant = keyof typeof catalogBreadth;

type CatalogBreadthNoteProps = {
  variant: CatalogBreadthVariant;
  className?: string;
};

export function CatalogBreadthNote({ variant, className = "" }: CatalogBreadthNoteProps) {
  return (
    <p
      className={`mx-auto flex max-w-xl items-center justify-center gap-2 text-center text-xs leading-relaxed text-cyan-400/50 ${className}`}
    >
      <MoreHorizontal className="h-3.5 w-3.5 shrink-0 text-cyan-400/40" aria-hidden />
      <span>{catalogBreadth[variant]}</span>
    </p>
  );
}
