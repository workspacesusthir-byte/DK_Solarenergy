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

export const metadata = createPageMetadata({
  title: "PM Surya Ghar Yojana Odisha | Solar Schemes | DK Solar",
  description:
    "Understand PM Surya Ghar for eligible Odisha households, check official guidance, and explore agriculture and industry solar support routes.",
  path: "/government-schemes",
  image: "/images/solar-panels/residential-solar.jpg",
  imageAlt: "Solar panels mounted on the roof of a home in India",
});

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
      <section className="relative isolate overflow-hidden bg-[#F0EDE3] pt-32 pb-16 text-charcoal sm:pt-36 lg:pt-40 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-36 h-[34rem] w-[34rem] rounded-full bg-solar-yellow/20 blur-[120px]"
        />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative z-10 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                PM Surya Ghar · Odisha
              </p>
              <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
                PM Surya Ghar for{" "}
                <span className="text-forest-mid">Odisha households.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Understand what to check, where official rules live, and how
                DK Solar can help with rooftop solar planning.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={homeContent.scheme.sourceHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
                >
                  <span>Check the official portal</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid"
                >
                  <span>Talk to DK Solar</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <ImageReveal className="relative aspect-[4/3.5] overflow-hidden rounded-3xl border border-white/15 bg-forest lg:col-span-6">
              <Image
                src="/images/solar-panels/residential-solar.jpg"
                alt="Solar panels mounted on the roof of a home in India"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-forest-deep/10"
              />
              <p className="absolute right-5 bottom-5 left-5 text-xs font-semibold tracking-[0.16em] text-white uppercase">
                Residential rooftop solar · illustrative
              </p>
            </ImageReveal>
          </div>
        </Container>
      </section>

      <section
        id="pm-surya-ghar"
        className="scroll-mt-24 bg-forest-deep py-20 text-white sm:py-24 lg:py-28"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
                PM Surya Ghar: Muft Bijli Yojana
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl">
                Central assistance for eligible homes.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/75">
                Rooftop solar can generate electricity for household use.
                Eligible residential consumers may receive central subsidy
                assistance under current scheme rules. Bill impact,
                eligibility, and application requirements depend on your
                system and the official process.
              </p>
              <p lang="or" className="odia-text mt-6 text-sm text-solar-yellow">
                ଯୋଗ୍ୟ ଘର ପାଇଁ ଛାତ ସୌର ଶକ୍ତି
              </p>
              <a
                href={homeContent.scheme.sourceHref}
                target="_blank"
                rel="noreferrer"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white"
              >
                <span>Review current eligibility</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="h-full rounded-3xl border border-white/12 bg-white/[0.04] p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-semibold tracking-[0.16em] text-solar-lime uppercase">
                  A household’s next steps
                </p>
                <ol className="mt-7 space-y-0">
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
                      className="grid gap-3 border-t border-white/12 py-5 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_1fr]"
                    >
                      <span className="font-display text-sm font-semibold tabular-nums text-solar-yellow">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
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
          <p className="mt-8 max-w-4xl text-xs leading-relaxed text-white/55">
            DK Solar can discuss system planning and installation steps. We
            are not a government agency and cannot approve applications,
            guarantee subsidy, or promise a bill reduction.
          </p>
        </Container>
      </section>

      <section
        id="scheme-guides"
        className="scroll-mt-24 bg-offwhite py-20 sm:py-24 lg:py-32"
      >
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
              Other support routes
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-charcoal sm:text-4xl">
              For agriculture and qualifying investment projects.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              These pathways have separate eligibility rules and Odisha
              implementation. Check the relevant authority before making plans.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {schemeGuides.map((guide, index) => {
              const Icon = guide.icon;

              return (
                <Reveal key={guide.title} delay={index * 0.08}>
                  <article className="flex h-full flex-col rounded-3xl border border-charcoal/10 bg-white p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="rounded-full bg-forest/8 px-3.5 py-2 text-xs font-semibold text-forest">
                        {guide.audience}
                      </span>
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-solar-yellow">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-charcoal">
                      {guide.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {guide.description}
                    </p>
                    <ul className="mt-5 space-y-3">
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
                    <div className="mt-auto flex flex-col items-start gap-3 border-t border-charcoal/10 pt-6">
                      {guide.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid"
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

          <div className="mt-8 rounded-2xl border border-solar-yellow/35 bg-solar-yellow/10 p-5 sm:p-6">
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

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-forest-deep p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
                Need help with solar planning?
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                We can help you understand the installation steps.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                For scheme eligibility and application status, the official
                programme administrators are the source of truth.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-solar-yellow-hover"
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
