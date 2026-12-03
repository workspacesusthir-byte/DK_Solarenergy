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
        "group inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solar-yellow",
        className
      )}
      aria-label="DK Solar & Energy Home"
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:rotate-12",
          isLight
            ? "bg-solar-yellow text-forest-deep"
            : "bg-forest text-solar-yellow"
        )}
      >
        <Sun className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
      </span>

      <span className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "font-display text-xl font-bold tracking-tight transition-colors",
            isLight ? "text-white" : "text-forest"
          )}
        >
          DK
        </span>
        <span
          className={cn(
            "text-xs font-semibold tracking-[0.18em] uppercase transition-colors",
            isLight ? "text-white/90" : "text-charcoal/85"
          )}
        >
          Solar &amp; Energy
        </span>
      </span>
    </Link>
  );
}
