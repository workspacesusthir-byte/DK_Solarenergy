import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Factory, Sprout } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { SchemeFoldingGuide } from "@/components/schemes/SchemeFoldingGuide";
import { Container } from "@/components/shared/Container/Container";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    title: "PM Surya Ghar Yojana Odisha | Solar Schemes | DK Solar",
    description:
      "Understand PM Surya Ghar central DBT subsidies up to ₹78,000, Odisha OREDA top-up incentives, ~7% solar loans, and the 6-step DISCOM net-metering process.",
    path: "/government-schemes",
    image: "/images/home/odisha-pm-surya-ghar.jpg",
    imageAlt: "Modern Odisha home fitted with PM Surya Ghar rooftop solar panels",
  });
}

interface SchemeGuide {
  audience: string;
  title: string;
  description: string;
  details: string[];
  icon: LucideIcon;
  links: Array<{ label: string; href: string }>;
}

const OTHER_SCHEME_GUIDES: SchemeGuide[] = [
  {
    audience: "Agriculture & Rural Solar",
    title: "PM-KUSUM Programme",
    description:
      "The Ministry of New and Renewable Energy’s dedicated solar programme for farmers and agricultural feeders. Active components and subsidies depend on current state-level implementation in Odisha.",
    details: [
      "Covers standalone solar agricultural pumps and grid-connected feeder solarisation under national components.",
      "Verify open Odisha application windows directly via MNRE and the Odisha Energy Department before committing.",
    ],
    icon: Sprout,
    links: [
      {
        label: "Open the PM-KUSUM portal",
        href: "https://pmkusum.mnre.gov.in/landing.html",
      },
      {
        label: "Odisha Energy Department",
        href: "https://energy.odisha.gov.in/",
      },
    ],
  },
  {
    audience: "Qualifying Industry & Enterprise",
    title: "Invest Odisha · IPR 2022 Incentives",
    description:
      "Odisha’s Industrial Policy Resolution (IPR) 2022 outlines structured investment and renewable-adoption incentives for eligible manufacturing and enterprise projects — distinct from residential rooftop subsidies.",
    details: [
      "Use the official Invest Odisha Incentives Wizard to check sector-specific eligibility and policy conditions.",
      "Commercial and industrial rooftop solar also benefits from daytime tariff savings and OERC net metering up to 500 kWp.",
    ],
    icon: Factory,
    links: [
      {
        label: "Check Invest Odisha Incentives Wizard",
        href: "https://investodisha.gov.in/incentives-wizard",
      },
      {
        label: "Odisha Renewable Energy (OREDA)",
        href: "https://oredaodisha.com/",
      },
    ],
  },
];

export default function GovernmentSchemesPage() {
  return (
    <>
      {/* Light Section 1 — Odisha PM Surya Ghar Hero */}
      <section className="site-page-hero relative isolate overflow-hidden bg-offwhite text-charcoal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-36 h-[24rem] w-[24rem] rounded-full bg-solar-yellow/20 blur-[100px] sm:h-[34rem] sm:w-[34rem] sm:blur-[120px]"
        />
        <Container>
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="relative z-10 lg:col-span-6">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-forest uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>PM Surya Ghar · Odisha Guide</span>
              </div>

              <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.15rem,4.7vw,4.1rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-charcoal sm:mt-5">
                PM Surya Ghar for{" "}
                <span className="text-forest-mid">Odisha households.</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base lg:text-lg">
                Compare Central DBT subsidies up to ₹78,000, explore Odisha
                state top-up incentives and ~7% collateral-free loans, and walk
                through every official DISCOM step clearly.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <Link
                  href="#pm-surya-ghar"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-forest-mid active:scale-[0.98] sm:w-auto"
                >
                  <span>Explore subsidy tiers</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href="https://pmsuryaghar.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid sm:justify-start"
                >
                  <span>Visit pmsuryaghar.gov.in</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>

            <ImageReveal className="relative aspect-[4/3.1] overflow-hidden rounded-[1.5rem] border border-charcoal/10 bg-forest sm:aspect-[4/3.3] sm:rounded-[2rem] lg:col-span-6">
              <Image
                src="/images/home/odisha-pm-surya-ghar.jpg"
                alt="Modern Odisha residence fitted with sleek rooftop solar panels"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-transparent to-forest-deep/10"
              />
              <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between gap-4 text-[11px] font-semibold tracking-[0.16em] text-white uppercase sm:text-xs">
                <span>Central DBT · Up to ₹78,000</span>
                <span className="text-solar-yellow">Odisha</span>
              </div>
            </ImageReveal>
          </div>
        </Container>
      </section>

      {/* Dark Section 2 (Subsidy & ~7% Loan Explorer) + Light Section 3 (GSAP Folding 6-Step Journey) */}
      <SchemeFoldingGuide />

      {/* Dark Section 4 — Other Odisha Solar Pathways (PM-KUSUM & Invest Odisha IPR 2022) */}
      <section
        id="scheme-guides"
        className="scroll-mt-24 bg-forest py-16 text-white sm:py-24 lg:py-28"
      >
        <Container>
          <Reveal className="max-w-3xl">
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-xs">
              <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
              <span>Agriculture &amp; Industry Routes</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-4xl lg:text-[3.25rem]">
              Support pathways beyond{" "}
              <span className="text-solar-yellow">home rooftops.</span>
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-white/75 sm:mt-4 sm:text-base">
              Agricultural and industrial solar programmes follow separate
              central and Odisha state eligibility frameworks. Confirm current
              terms with the official portals below.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {OTHER_SCHEME_GUIDES.map((guide, index) => {
              const Icon = guide.icon;
              return (
                <Reveal key={guide.title} delay={index * 0.08}>
                  <article className="flex h-full flex-col rounded-[1.5rem] border border-white/12 bg-forest-deep/65 p-6 sm:rounded-[2rem] sm:p-8 lg:p-10">
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-solar-lime uppercase">
                        <span className="h-px w-4 bg-solar-yellow" aria-hidden="true" />
                        <span>{guide.audience}</span>
                      </span>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-solar-yellow">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-white">
                      {guide.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-white/74 sm:text-base">
                      {guide.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {guide.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-3 text-sm leading-relaxed text-white/80"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-solar-yellow"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/12 pt-5 sm:mt-auto sm:pt-6">
                      {guide.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-7 rounded-2xl border border-solar-yellow/25 bg-solar-yellow/10 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-white/85">
              <strong className="font-semibold text-solar-yellow">
                Note for commercial solar:
              </strong>{" "}
              PM Surya Ghar applies exclusively to eligible residential
              electricity connections, not general commercial rooftops.
              Businesses in Odisha save primarily through daytime peak-tariff
              offset, OERC net metering, and qualifying IPR 2022 project
              provisions.
            </p>
          </div>
        </Container>
      </section>

      {/* Light Section 5 — Clean Consultation CTA bridging into dark Charcoal Footer */}
      <section className="bg-offwhite py-16 sm:py-22">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-forest-deep p-6 text-white sm:gap-8 sm:rounded-[2rem] sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <Reveal className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>Need guidance on your roof?</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Plan your solar system &amp; DISCOM paperwork with clarity.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Share your district, DISCOM, and monthly electricity bill —
                we’ll walk you through realistic kW sizing and installation
                steps.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="w-full sm:w-auto">
              <Link
                href="/contact#quote"
                className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-7 py-3.5 text-sm font-semibold text-forest-deep transition-all hover:bg-solar-yellow-hover active:scale-[0.98] sm:w-auto"
              >
                <span>Talk to DK Solar</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
