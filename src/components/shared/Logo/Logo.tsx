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
        "inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solar-amber",
        className
      )}
      aria-label="DK Solar & Energy Home"
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
          isLight
            ? "bg-solar-amber text-solar-navy"
            : "bg-solar-navy text-solar-amber"
        )}
      >
        <Sun className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
      </span>

      <span className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "font-serif text-xl font-bold tracking-tight transition-colors",
            isLight ? "text-white" : "text-solar-navy"
          )}
        >
          DK
        </span>
        <span
          className={cn(
            "text-xs font-semibold tracking-[0.16em] uppercase transition-colors",
            isLight ? "text-white/90" : "text-solar-navy/85"
          )}
        >
          Solar &amp; Energy
        </span>
      </span>
    </Link>
  );
}
