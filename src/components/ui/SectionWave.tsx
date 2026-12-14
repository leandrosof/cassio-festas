import { cn } from "@/utils/cn";

interface SectionWaveProps {
  className?: string;
  flip?: boolean;
}

export function SectionWave({ className, flip }: SectionWaveProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none -mt-px w-full overflow-hidden", className)}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={cn("block h-12 w-full sm:h-16", flip && "rotate-180")}
      >
        <path
          d="M0 34c120-30 234-34 360-12 126 22 228 48 360 40 132-8 222-44 360-42 132 2 240 24 360 38v22H0V34Z"
          fill="currentColor"
        />
        <path
          d="M0 52c110-18 240-16 350 2 110 18 240 26 360 12 120-14 240-38 370-30 120 8 240 30 360 32v12H0V52Z"
          fill="currentColor"
          opacity=".55"
        />
      </svg>
    </div>
  );
}
