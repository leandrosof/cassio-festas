import Image from "next/image";
import { cn } from "@/utils/cn";

interface LogoProps {
  className?: string;
  priority?: boolean;
  showTagline?: boolean;
  dark?: boolean;
}

export function Logo({
  className,
  priority = false,
  showTagline = true,
  dark = false,
}: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/images/logo-cassio-festas.png"
        alt="Logo Cássio Festas"
        width={56}
        height={56}
        priority={priority}
        className="size-12 shrink-0 drop-shadow-[0_6px_12px_rgba(239,71,111,0.2)] sm:size-14"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-semibold tracking-tight sm:text-xl",
            dark ? "text-white" : "text-ink",
          )}
        >
          Cássio Festas
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 text-[10px] font-bold uppercase tracking-[0.16em] sm:text-[11px]",
              dark ? "text-white/55" : "text-muted",
            )}
          >
            Festas & Eventos
          </span>
        ) : null}
      </span>
    </span>
  );
}
