import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/shared/Container/Container";
import { Logo } from "@/components/shared/Logo/Logo";
import type { SiteSettings } from "@/types/site-settings";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-charcoal text-white/75">
      <Container className="pt-14 pb-24 sm:pt-20 sm:pb-12 lg:pt-28 lg:pb-14">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 sm:gap-8 sm:pb-14 lg:flex-row lg:items-end lg:pb-18">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
              DK Solar &amp; Energy
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-white sm:mt-4 sm:text-5xl lg:text-6xl">
              Solar for Odisha.
              <br />
              <span className="text-white/55">Guidance for every property.</span>
            </h2>
          </div>

          <Link
            href={settings.footerCtaHref}
            className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-solar-yellow px-7 py-3.5 text-sm font-semibold text-forest-deep whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] hover:bg-solar-yellow-hover sm:w-auto sm:py-4"
          >
            <span>{settings.footerCtaLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:gap-12 sm:py-14 lg:grid-cols-12 lg:py-16">
          <div className="col-span-2 lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65 sm:mt-5">
              {settings.footerIntro}
            </p>
          </div>

          {settings.footerLinkGroups.map((group) => (
            <div key={group.title} className="col-span-1 lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-solar-lime uppercase">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-1 sm:mt-5 sm:space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-sm text-white/70 transition-colors hover:text-white sm:min-h-0 sm:py-1"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-solar-lime uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75 sm:mt-5 sm:space-y-3">
              {settings.contactEmail ? (
                <li>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="inline-flex min-h-11 items-center gap-3 break-all transition-colors hover:text-white sm:min-h-0"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-solar-yellow"
                      aria-hidden="true"
                    />
                    <span>{settings.contactEmail}</span>
                  </a>
                </li>
              ) : null}
              {settings.contactPhone ? (
                <li>
                  <a
                    href={`tel:${settings.contactPhone}`}
                    className="inline-flex min-h-11 items-center transition-colors hover:text-white sm:min-h-0"
                  >
                    {settings.contactPhone}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:pt-8">
          <p>
            &copy; {new Date().getFullYear()} {settings.siteName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={settings.footerCtaHref}
              className="inline-flex min-h-10 items-center transition-colors hover:text-white sm:min-h-0"
            >
              {settings.footerCtaLabel}
            </Link>
            <Link
              href="/cms"
              className="inline-flex min-h-10 items-center transition-colors hover:text-white sm:min-h-0"
            >
              CMS Portal
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
