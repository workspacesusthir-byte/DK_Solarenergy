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
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "text-xs font-semibold tracking-[0.14em] uppercase",
          isDark ? "text-solar-amber" : "text-solar-green"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl",
          isDark ? "text-white" : "text-solar-navy"
        )}
      >
        {headline}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            isDark ? "text-slate-300" : "text-solar-slate"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
