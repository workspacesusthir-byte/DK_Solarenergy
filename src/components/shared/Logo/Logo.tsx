import Link from "next/link";
import { Sun } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function Logo({ variant = "dark", className }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/#hero"
      className={cn(
        "group inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solar-yellow sm:gap-3",
        className
      )}
      aria-label="DK Solar & Energy Home"
    >
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-xl transition-transform duration-300 group-hover:rotate-12 sm:h-9 sm:w-9",
          isLight
            ? "bg-solar-yellow text-forest-deep"
            : "bg-forest text-solar-yellow"
        )}
      >
        <Sun className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
      </span>

      <span className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight transition-colors sm:text-xl",
            isLight ? "text-white" : "text-forest"
          )}
        >
          DK
        </span>
        <span
          className={cn(
            "text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors sm:text-xs sm:tracking-[0.18em]",
            isLight ? "text-white/90" : "text-charcoal/85"
          )}
        >
          Solar &amp; Energy
        </span>
      </span>
    </Link>
  );
}
