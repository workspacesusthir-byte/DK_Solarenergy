import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  headline,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs",
          isDark ? "text-solar-lime" : "text-forest"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-2xl font-semibold leading-[1.08] tracking-tight sm:mt-4 sm:text-4xl lg:text-5xl",
          isDark ? "text-white" : "text-charcoal"
        )}
      >
        {headline}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-3.5 max-w-2xl text-sm leading-relaxed sm:mt-5 sm:text-lg",
            isCenter && "mx-auto",
            isDark ? "text-white/70" : "text-muted"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
