import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { footerLinkGroups } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container/Container";
import { Logo } from "@/components/shared/Logo/Logo";

export function Footer() {
  return (
    <footer className="bg-solar-navy-deep text-slate-300">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/85">
              {siteConfig.footerIntro}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-solar-amber"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {footerLinkGroups.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-solar-amber uppercase">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-300/85 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-solar-amber uppercase">
              Contact Information
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-300/90">
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-solar-green"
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
                  className="mt-0.5 h-4 w-4 shrink-0 text-solar-green"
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
                  className="mt-0.5 h-4 w-4 shrink-0 text-solar-green"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-solar-green"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/#quote" className="transition-colors hover:text-white">
              Request Consultation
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
