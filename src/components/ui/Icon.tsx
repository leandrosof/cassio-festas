import type { IconName } from "@/types";
import { cn } from "@/utils/cn";

interface IconProps {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

const strokePaths: Record<Exclude<IconName, "whatsapp" | "instagram" | "tiktok">, React.ReactNode> = {
  "arrow-right": (
    <>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  phone: (
    <path d="M7.5 3.5h-2A2.5 2.5 0 0 0 3 6c0 8.28 6.72 15 15 15a2.5 2.5 0 0 0 2.5-2.5v-2a1 1 0 0 0-.76-.97l-3.2-.8a1 1 0 0 0-1 .27l-1.1 1.1a12.05 12.05 0 0 1-6.54-6.54l1.1-1.1a1 1 0 0 0 .27-1l-.8-3.2a1 1 0 0 0-.97-.76Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 5 3.5 8.5 7 10 3.5-1.5 7-5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  truck: (
    <>
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="18" cy="18" r="1.8" />
    </>
  ),
  "credit-card": (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M7 15h3" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4L12 3Z" />
      <path d="m18 14 .8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z" />
      <path d="m6 15 .6 1.4L8 17l-1.4.6L6 19l-.6-1.4L4 17l1.4-.6L6 15Z" />
    </>
  ),
  balloon: (
    <>
      <path d="M12 14c3.3 0 6-2.8 6-6.2S15.3 2 12 2 6 4.6 6 7.8 8.7 14 12 14Z" />
      <path d="M12 14v2" />
      <path d="M9.5 20c1-1.5 4-1.5 5 0" />
    </>
  ),
  water: (
    <>
      <path d="M3 8c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 3-2" />
      <path d="M3 13c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 3-2" />
      <path d="M3 18c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 3-2" />
    </>
  ),
  gamepad: (
    <>
      <path d="M8 8h8a4 4 0 0 1 3.8 5.2l-1.2 3.6a2 2 0 0 1-3.3.8L13 15h-2l-2.3 2.6a2 2 0 0 1-3.3-.8l-1.2-3.6A4 4 0 0 1 8 8Z" />
      <path d="M8 10v3M6.5 11.5h3" />
      <circle cx="16" cy="11" r=".8" />
      <circle cx="18" cy="13" r=".8" />
    </>
  ),
  utensils: (
    <>
      <path d="M6 3v8M9 3v8M6 7h3" />
      <path d="M7.5 11v10" />
      <path d="M16 3c-1.5 1-2 3-2 5s.5 4 2 5v8" />
      <path d="M16 3c1.5 1 2 3 2 5s-.5 4-2 5" />
    </>
  ),
  table: (
    <>
      <path d="M3 7h18" />
      <path d="M5 7v12M19 7v12" />
      <path d="M3 12h18" />
      <path d="M9 12v7M15 12v7" />
    </>
  ),
  star: <path d="m12 3 2.6 5.4 5.9.8-4.3 4.2 1 5.9L12 16.5l-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3Z" />,
  heart: <path d="M20.4 5.6a5 5 0 0 0-7.1 0L12 6.9l-1.3-1.3a5 5 0 1 0-7.1 7.1L12 21l8.4-8.3a5 5 0 0 0 0-7.1Z" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6" />
      <path d="M18 14.5c2 .8 3 3 3 5.5" />
    </>
  ),
  party: (
    <>
      <path d="m4 20 4.5-11 6.5 6.5L4 20Z" />
      <path d="M14 4c.5 1 1 1.5 2 2M18 2v3M22 6h-3" />
      <path d="M10 3c-.4.8-.8 1.2-1.5 1.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3 10h18" />
      <path d="M8 14h2M14 14h2M8 17h2" />
    </>
  ),
};

export function Icon({ name, className = "size-5", strokeWidth = 1.9 }: IconProps) {
  if (name === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={cn(className)} fill="currentColor">
        <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.02Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.03-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.69 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={cn(className)} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={cn(className)} fill="currentColor">
        <path d="M16.6 5.82a5.2 5.2 0 0 0 3.02 3.02c.36.11.74.2 1.13.26v3.02a8.24 8.24 0 0 1-4.15-1.25v5.7a5.6 5.6 0 1 1-5.6-5.6c.2 0 .39.01.58.03v3.12a2.53 2.53 0 1 0 1.78 2.41V2h3.02c.06.72.28 1.42.62 2.05a5.2 5.2 0 0 0 1.6 1.77Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn(className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {strokePaths[name]}
    </svg>
  );
}
