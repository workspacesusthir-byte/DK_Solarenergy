import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { footerLinkGroups } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container/Container";
import { Logo } from "@/components/shared/Logo/Logo";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/75">
      <Container className="pt-20 pb-12 lg:pt-28 lg:pb-14">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:pb-18">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
              DK Solar &amp; Energy
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Clean Energy.
              <br />
              <span className="text-white/55">Engineered for Decades.</span>
            </h2>
          </div>

          <Link
            href="/#quote"
            className="group inline-flex items-center gap-3 rounded-full bg-solar-yellow px-7 py-4 text-sm font-semibold text-forest-deep whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-solar-yellow-hover"
          >
            <span>Start Your Solar Assessment</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {siteConfig.footerIntro}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 text-xs font-medium text-white/75 transition-colors hover:text-solar-yellow"
                >
                  {social.label}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {footerLinkGroups.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-solar-lime uppercase">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-solar-lime uppercase">
              Contact
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/#quote" className="transition-colors hover:text-white">
              Free Quote
            </Link>
            <Link href="/cms" className="transition-colors hover:text-white">
              CMS Portal
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
