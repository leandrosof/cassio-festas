import type { Accent } from "@/types";
import { cn } from "@/utils/cn";

const accentStyles: Record<Accent, string> = {
  sky: "bg-sky-soft text-sky-deep ring-sky/20",
  pink: "bg-pink-soft text-pink-dark ring-pink/20",
  yellow: "bg-yellow-soft text-amber-700 ring-yellow/30",
  mint: "bg-mint-soft text-emerald-700 ring-mint/25",
};

interface BadgeProps {
  children: React.ReactNode;
  accent?: Accent;
  className?: string;
}

export function Badge({ children, accent = "sky", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide ring-1 ring-inset",
        accentStyles[accent],
        className,
      )}
    >
      {children}
    </span>
  );
}
