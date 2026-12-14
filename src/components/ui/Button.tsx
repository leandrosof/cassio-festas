import type { IconName } from "@/types";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";

type ButtonVariant =
  | "primary"
  | "whatsapp"
  | "secondary"
  | "pink"
  | "yellow"
  | "ghost";

type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky/30 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:bg-slate-800",
  whatsapp:
    "bg-mint text-emerald-950 shadow-[0_14px_30px_-14px_rgba(6,214,160,0.75)] hover:-translate-y-0.5 hover:bg-mint/90",
  secondary:
    "border border-line bg-white text-ink shadow-sm hover:-translate-y-0.5 hover:border-sky/40 hover:bg-sky-soft/40",
  pink: "bg-pink text-white shadow-[0_14px_30px_-14px_rgba(239,71,111,0.7)] hover:-translate-y-0.5 hover:bg-pink/90",
  yellow: "bg-yellow text-ink shadow-[0_14px_30px_-14px_rgba(255,209,102,0.8)] hover:-translate-y-0.5 hover:bg-yellow/90",
  ghost: "text-ink hover:bg-slate-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-sm sm:text-base",
  lg: "h-14 px-6 text-base",
};

interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  iconPosition?: "left" | "right";
  external?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = "whatsapp",
  size = "md",
  icon,
  iconPosition = "left",
  external,
  className,
  ...props
}: ButtonLinkProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {icon && iconPosition === "left" ? (
        <Icon name={icon} className="size-[1.15em]" />
      ) : null}
      <span>{children}</span>
      {icon && iconPosition === "right" ? (
        <Icon name={icon} className="size-[1.15em]" />
      ) : null}
    </a>
  );
}
