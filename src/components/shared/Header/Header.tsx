"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail, Menu, Sun, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo/Logo";
import { Container } from "@/components/shared/Container/Container";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/site-settings";

export function Header({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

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
          ? "border-b border-charcoal/8 bg-offwhite/94 backdrop-blur-xl"
          : "border-b border-white/10 bg-forest-deep/30 backdrop-blur-md"
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between gap-3 transition-all duration-300 sm:gap-4 xl:gap-8",
            scrolled
              ? "h-14 sm:h-16 lg:h-18"
              : "h-16 sm:h-18 lg:h-20"
          )}
        >
          <Logo variant={isLightHeader ? "dark" : "light"} />

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-8"
          >
            {settings.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200",
                    !isActive &&
                      "after:absolute after:inset-x-0 after:bottom-1 after:h-[1.5px] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100",
                    isLightHeader
                      ? isActive
                        ? "font-semibold text-forest"
                        : "text-charcoal/75 hover:text-forest after:bg-forest/50"
                      : isActive
                        ? "font-semibold text-white"
                        : "text-white/82 hover:text-white after:bg-solar-yellow/75"
                  )}
                >
                  {item.label}

                  {isActive ? (
                    <motion.span
                      layoutId="header-active-solar-bar"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-1 bottom-0 flex items-center gap-1"
                    >
                      <span
                        className={cn(
                          "h-[2px] flex-1 rounded-full bg-gradient-to-r from-transparent",
                          isLightHeader
                            ? "via-solar-yellow/70 to-solar-yellow"
                            : "via-solar-yellow/65 to-solar-yellow"
                        )}
                      />
                      <motion.span
                        animate={prefersReduced ? undefined : { rotate: 360 }}
                        transition={
                          prefersReduced
                            ? undefined
                            : {
                                duration: 14,
                                repeat: Infinity,
                                ease: "linear",
                              }
                        }
                        className={cn(
                          "relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full",
                          isLightHeader
                            ? "bg-forest text-solar-yellow shadow-[0_0_8px_rgba(244,196,48,0.45)]"
                            : "bg-solar-yellow/15 text-solar-yellow drop-shadow-[0_0_6px_rgba(244,196,48,0.75)]"
                        )}
                      >
                        <Sun className="h-2.5 w-2.5" strokeWidth={2.4} />
                      </motion.span>
                      <span
                        className={cn(
                          "h-[2px] flex-1 rounded-full bg-gradient-to-l from-transparent",
                          isLightHeader
                            ? "via-solar-yellow/70 to-solar-yellow"
                            : "via-solar-yellow/65 to-solar-yellow"
                        )}
                      />
                    </motion.span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0 sm:gap-3">
            <Link
              href={settings.headerCtaHref}
              aria-label={settings.headerCtaLabel}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-solar-yellow text-forest-deep transition-transform duration-150 active:scale-95 hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow sm:hidden"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={settings.headerCtaHref}
              className="group hidden min-h-11 items-center gap-2 rounded-full bg-solar-yellow px-5 py-2.5 text-sm font-semibold text-forest-deep whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow sm:inline-flex"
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
                "inline-flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-150 active:scale-95 lg:hidden",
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
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 top-14 z-[-1] bg-forest-deep/45 backdrop-blur-xs sm:top-16 lg:hidden"
            />
            <motion.div
              key="mobile-nav-panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-charcoal/10 bg-offwhite shadow-2xl lg:hidden"
            >
              <Container className="py-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                  {settings.navigation.map((item, index) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);

                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.2,
                          delay: index * 0.035,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "flex min-h-12 items-center justify-between rounded-xl px-3.5 py-3 font-display text-lg font-medium transition-colors active:bg-forest/10",
                            isActive
                              ? "border-l-2 border-solar-yellow bg-forest/8 font-semibold text-forest"
                              : "text-charcoal hover:bg-forest/5 hover:text-forest"
                          )}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            {isActive ? (
                              <motion.span
                                animate={prefersReduced ? undefined : { rotate: 360 }}
                                transition={
                                  prefersReduced
                                    ? undefined
                                    : {
                                        duration: 14,
                                        repeat: Infinity,
                                        ease: "linear",
                                      }
                                }
                                aria-hidden="true"
                                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-forest text-solar-yellow"
                              >
                                <Sun className="h-3 w-3" strokeWidth={2.4} />
                              </motion.span>
                            ) : null}
                            <span>{item.label}</span>
                          </span>
                          <ArrowUpRight
                            className={cn(
                              "h-4 w-4",
                              isActive ? "text-forest" : "text-charcoal/35"
                            )}
                            aria-hidden="true"
                          />
                        </Link>
                      </motion.div>
                    );
                  })}

                  <div className="mt-4 space-y-3 border-t border-charcoal/10 pt-5">
                    <Link
                      href={settings.headerCtaHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep transition-transform active:scale-[0.98] hover:bg-solar-yellow-hover"
                    >
                      <span>{settings.headerCtaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {settings.contactEmail ? (
                      <a
                        href={`mailto:${settings.contactEmail}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-charcoal/12 bg-white px-5 py-2.5 text-xs font-semibold text-forest transition-colors hover:bg-forest/5"
                      >
                        <Mail className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                        <span>{settings.contactEmail}</span>
                      </a>
                    ) : null}
                  </div>
                </nav>
              </Container>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
