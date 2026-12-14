import { cartoesAceitos } from "@/data/contatos";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";

interface PaymentMethodsProps {
  className?: string;
  tone?: "light" | "dark";
}

export function PaymentMethods({ className, tone = "light" }: PaymentMethodsProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span
        className={cn(
          "mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider",
          tone === "dark" ? "text-white/60" : "text-muted",
        )}
      >
        <Icon name="credit-card" className="size-4" />
        Aceitamos
      </span>
      {cartoesAceitos.map((cartao) => (
        <span
          key={cartao}
          className={cn(
            "rounded-lg px-2.5 py-1.5 text-[11px] font-bold tracking-wide",
            tone === "dark"
              ? "bg-white/10 text-white/85 ring-1 ring-white/10"
              : "bg-white text-ink-soft ring-1 ring-line",
          )}
        >
          {cartao}
        </span>
      ))}
    </div>
  );
}
