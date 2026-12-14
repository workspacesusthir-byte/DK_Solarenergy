"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo/Logo";
import { Container } from "@/components/shared/Container/Container";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/site-settings";

export function Header({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const hasDarkHero = pathname === "/" || pathname === "/services";
  const isLightHeader = scrolled || mobileMenuOpen || !hasDarkHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isLightHeader
          ? "border-b border-charcoal/8 bg-offwhite/92 backdrop-blur-xl"
          : "border-b border-white/10 bg-forest-deep/25 backdrop-blur-md"
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-300 xl:gap-8",
            scrolled ? "h-18" : "h-22"
          )}
        >
          <Logo variant={isLightHeader ? "dark" : "light"} />

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-8"
          >
            {settings.navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100",
                  isLightHeader
                    ? "text-charcoal/75 hover:text-forest after:bg-forest"
                    : "text-white/85 hover:text-white after:bg-solar-yellow"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={settings.headerCtaHref}
              aria-label={settings.headerCtaLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-solar-yellow text-forest-deep transition-colors hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow sm:hidden"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={settings.headerCtaHref}
              className="group hidden items-center gap-2 rounded-full bg-solar-yellow px-5 py-2.5 text-sm font-semibold text-forest-deep whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow sm:inline-flex"
            >
              <span>{settings.headerCtaLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden",
                isLightHeader
                  ? "text-forest hover:bg-charcoal/6"
                  : "text-white hover:bg-white/10"
              )}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-charcoal/10 bg-offwhite lg:hidden"
          >
            <Container className="py-6">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {settings.navigation.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-3.5 font-display text-xl font-medium text-forest transition-colors hover:bg-forest/5"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-4 border-t border-charcoal/10 pt-5">
                  <Link
                    href={settings.headerCtaHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-solar-yellow-hover"
                  >
                    {settings.headerCtaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </nav>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
