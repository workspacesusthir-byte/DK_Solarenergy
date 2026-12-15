import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Factory,
  Sprout,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/shared/Container/Container";
import { homeContent } from "@/data/home";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return createPageMetadata({
  title: "PM Surya Ghar Yojana Odisha | Solar Schemes | DK Solar",
  description:
    "Understand PM Surya Ghar for eligible Odisha households, check official guidance, and explore agriculture and industry solar support routes.",
  path: "/government-schemes",
  image: "/images/solar-panels/residential-solar.jpg",
  imageAlt: "Solar panels on a home roof beside palm trees",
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

const schemeGuides: SchemeGuide[] = [
  {
    audience: "For farmers and agriculture",
    title: "PM-KUSUM",
    description:
      "The Ministry of New and Renewable Energy’s agriculture-focused solar programme. The applicable component and availability depend on the applicant and current state implementation.",
    details: [
      "Review the current components and applicant criteria on the national portal.",
      "Confirm whether an application window or component is available in Odisha before making plans.",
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
    audience: "For qualifying businesses and industry",
    title: "Odisha investment incentives",
    description:
      "Odisha’s Invest Odisha Incentives Wizard outlines incentives under the Investment Promotion Resolution 2022. These are project- and sector-dependent investment incentives, not a general rooftop-solar subsidy.",
    details: [
      "The official wizard provides an estimate based on proposed project details.",
      "Confirm the relevant sector, current conditions, and eligibility with the government before relying on an incentive.",
    ],
    icon: Factory,
    links: [
      {
        label: "Check Invest Odisha incentives",
        href: "https://investodisha.gov.in/incentives-wizard",
      },
    ],
  },
];

export default function GovernmentSchemesPage() {
  return (
    <>
      <section className="site-page-hero relative isolate overflow-hidden bg-offwhite text-charcoal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-36 h-[24rem] w-[24rem] rounded-full bg-solar-yellow/20 blur-[100px] sm:h-[34rem] sm:w-[34rem] sm:blur-[120px]"
        />
        <Container>
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative z-10 lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-forest uppercase sm:text-xs">
                PM Surya Ghar · Odisha
              </p>
              <h1 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl">
                PM Surya Ghar for{" "}
                <span className="text-forest-mid">Odisha households.</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-lg">
                Understand what to check, where official rules live, and how
                DK Solar can help with rooftop solar planning.
              </p>
              <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <a
                  href={homeContent.scheme.sourceHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid active:scale-[0.98] sm:w-auto"
                >
                  <span>Check the official portal</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid sm:justify-start"
                >
                  <span>Talk to DK Solar</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <ImageReveal className="relative aspect-[4/3.2] overflow-hidden rounded-2xl border border-white/15 bg-forest sm:aspect-[4/3.5] sm:rounded-3xl lg:col-span-6">
              <Image
                src="/images/solar-panels/residential-solar.jpg"
                alt="Solar panels on a home roof beside palm trees"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-forest-deep/10"
              />
              <p className="absolute right-4 bottom-4 left-4 text-[11px] font-semibold tracking-[0.16em] text-white uppercase sm:right-5 sm:bottom-5 sm:left-5 sm:text-xs">
                Residential rooftop solar · illustrative
              </p>
            </ImageReveal>
          </div>
        </Container>
      </section>

      <section
        id="pm-surya-ghar"
        className="site-content-section scroll-mt-24 bg-forest-deep text-white"
      >
        <Container>
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase sm:text-xs">
                PM Surya Ghar: Muft Bijli Yojana
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-[1.08] tracking-tight sm:mt-4 sm:text-4xl">
                Central assistance for eligible homes.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:mt-5 sm:text-base">
                Rooftop solar can generate electricity for household use.
                Eligible residential consumers may receive central subsidy
                assistance under current scheme rules. Bill impact,
                eligibility, and application requirements depend on your
                system and the official process.
              </p>
              <p lang="or" className="odia-text mt-5 text-sm text-solar-yellow sm:mt-6">
                ଯୋଗ୍ୟ ଘର ପାଇଁ ଛାତ ସୌର ଶକ୍ତି
              </p>
              <a
                href={homeContent.scheme.sourceHref}
                target="_blank"
                rel="noreferrer"
                className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white sm:mt-7"
              >
                <span>Review current eligibility</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:rounded-3xl sm:p-8 lg:p-10">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-solar-lime uppercase sm:text-xs">
                  A household’s next steps
                </p>
                <ol className="mt-5 space-y-0 sm:mt-7">
                  {[
                    {
                      title: "Check your eligibility",
                      detail:
                        "Confirm the current household and electricity-connection requirements on the official portal.",
                    },
                    {
                      title: "Review the installation process",
                      detail:
                        "Follow current instructions for vendor selection, system requirements, and application details.",
                    },
                    {
                      title: "Complete the official steps",
                      detail:
                        "Submit the required information through the government process. Approval and assistance are decided by the scheme administrators.",
                    },
                  ].map((step, index) => (
                    <li
                      key={step.title}
                      className="grid gap-2 border-t border-white/12 py-4 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_1fr] sm:gap-3 sm:py-5"
                    >
                      <span className="font-display text-sm font-semibold tabular-nums text-solar-yellow">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
          <p className="mt-7 max-w-4xl text-xs leading-relaxed text-white/55 sm:mt-8">
            DK Solar can discuss system planning and installation steps. We
            are not a government agency and cannot approve applications,
            guarantee subsidy, or promise a bill reduction.
          </p>
        </Container>
      </section>

      <section
        id="scheme-guides"
        className="site-content-section scroll-mt-24 bg-offwhite"
      >
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-forest uppercase sm:text-xs">
              Other support routes
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-[1.08] tracking-tight text-charcoal sm:mt-4 sm:text-4xl">
              For agriculture and qualifying investment projects.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
              These pathways have separate eligibility rules and Odisha
              implementation. Check the relevant authority before making plans.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-2">
            {schemeGuides.map((guide, index) => {
              const Icon = guide.icon;

              return (
                <Reveal key={guide.title} delay={index * 0.08}>
                  <article className="flex h-full flex-col rounded-2xl border border-charcoal/10 bg-white p-5 sm:rounded-3xl sm:p-8">
                    <div className="flex items-center justify-between gap-3 sm:gap-4">
                      <span className="rounded-full bg-forest/8 px-3 py-1.5 text-[11px] font-semibold text-forest sm:px-3.5 sm:py-2 sm:text-xs">
                        {guide.audience}
                      </span>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-solar-yellow sm:h-11 sm:w-11">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold leading-tight text-charcoal sm:mt-6 sm:text-2xl">
                      {guide.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3">
                      {guide.description}
                    </p>
                    <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                      {guide.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-3 text-sm leading-relaxed text-charcoal/80"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-solar-yellow"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-col items-start gap-1 border-t border-charcoal/10 pt-4 sm:mt-auto sm:gap-2 sm:pt-6">
                      {guide.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid"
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

          <div className="mt-6 rounded-2xl border border-solar-yellow/35 bg-solar-yellow/10 p-4 sm:mt-8 sm:p-6">
            <p className="text-sm leading-relaxed text-charcoal/80">
              <strong className="font-semibold text-charcoal">
                For commercial solar:
              </strong>{" "}
              PM Surya Ghar is for eligible residential consumers, not a
              general business rooftop subsidy. Odisha investment incentives
              apply only to qualifying projects under current policy terms.
              Confirm all details with official departments.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-forest-deep p-6 text-white sm:gap-8 sm:rounded-3xl sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <Reveal className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase sm:text-xs">
                Need help with solar planning?
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:mt-4 sm:text-4xl">
                We can help you understand the installation steps.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:mt-4 sm:text-base">
                For scheme eligibility and application status, the official
                programme administrators are the source of truth.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="w-full sm:w-auto">
              <Link
                href="/contact"
                className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3 text-sm font-semibold text-forest-deep transition-colors hover:bg-solar-yellow-hover active:scale-[0.98] sm:w-auto"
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
