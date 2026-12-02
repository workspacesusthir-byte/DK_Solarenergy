"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { headerCta, mainNavigation } from "@/config/navigation";
import { Logo } from "@/components/shared/Logo/Logo";
import { Container } from "@/components/shared/Container/Container";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!headerRef.current || prefersReducedMotion()) return;
    const { gsap } = registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" }
      );
    }, headerRef);

    return () => ctx.revert();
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

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-200",
        scrolled || mobileMenuOpen
          ? "border-b border-slate-200/80 bg-white/95 shadow-xs backdrop-blur-md"
          : "border-b border-white/10 bg-solar-navy/35 backdrop-blur-sm"
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-8">
          <Logo variant={scrolled || mobileMenuOpen ? "dark" : "light"} />

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {mainNavigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100",
                  scrolled
                    ? "text-solar-navy/80 hover:text-solar-navy after:bg-solar-green"
                    : "text-white/90 hover:text-white after:bg-solar-amber"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={headerCta.href}
              className="hidden items-center justify-center rounded-lg bg-solar-amber px-5 py-2.5 text-sm font-semibold text-solar-navy whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-solar-amber-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-amber sm:inline-flex"
            >
              {headerCta.label}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors lg:hidden",
                scrolled || mobileMenuOpen
                  ? "text-solar-navy hover:bg-slate-100"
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

      {mobileMenuOpen ? (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <Container className="py-5">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {mainNavigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-solar-navy transition-colors hover:bg-solar-mist"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 border-t border-slate-100 pt-4">
                <Link
                  href={headerCta.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-lg bg-solar-amber px-5 py-3 text-sm font-semibold text-solar-navy transition-colors hover:bg-solar-amber-hover"
                >
                  {headerCta.label}
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
