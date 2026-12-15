"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { HomePageContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";

type SchemeContent = HomePageContent["scheme"];

interface SchemeSectionProps {
  content: SchemeContent;
}

interface CapacityTier {
  id: "1kw" | "2kw" | "3kw";
  label: string;
  tag: string;
  centralSubsidy: string;
  odishaTopUp: string;
  combinedNote: string;
  monthlyUnits: string;
  roofArea: string;
  meterFill: number;
}

const CAPACITY_TIERS: CapacityTier[] = [
  {
    id: "1kw",
    label: "1 kW",
    tag: "Compact home",
    centralSubsidy: "₹30,000",
    odishaTopUp: "Up to ₹25,000*",
    combinedNote: "Direct Bank Transfer (DBT) after DISCOM commissioning",
    monthlyUnits: "~120–130 units",
    roofArea: "~100 sq.ft",
    meterFill: 38,
  },
  {
    id: "2kw",
    label: "2 kW",
    tag: "2–3 BHK home",
    centralSubsidy: "₹60,000",
    odishaTopUp: "Up to ₹50,000*",
    combinedNote: "₹30,000 per kW central assistance up to 2 kW",
    monthlyUnits: "~240–260 units",
    roofArea: "~200 sq.ft",
    meterFill: 76,
  },
  {
    id: "3kw",
    label: "3 kW+",
    tag: "Full family home",
    centralSubsidy: "₹78,000",
    odishaTopUp: "Up to ₹60,000*",
    combinedNote: "Maximum central subsidy cap for 3 kW and above",
    monthlyUnits: "~360–400 units",
    roofArea: "~300 sq.ft",
    meterFill: 100,
  },
];

export function SchemeSection({ content }: SchemeSectionProps) {
  const [selectedTierId, setSelectedTierId] = useState<CapacityTier["id"]>("3kw");
  const activeTier =
    CAPACITY_TIERS.find((tier) => tier.id === selectedTierId) ?? CAPACITY_TIERS[2];

  return (
    <section
      id="pm-surya-ghar"
      className="relative isolate overflow-hidden bg-forest py-14 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-solar-yellow/12 blur-[110px] sm:h-[32rem] sm:w-[32rem] sm:blur-[130px]"
        data-home-gsap-parallax
      />

      <Container className="relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Researched PM Surya Ghar + Interactive Odisha Tier Explorer */}
          <div className="flex flex-col justify-between lg:col-span-6" data-home-gsap-reveal>
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase sm:text-xs">
                <span
                  aria-hidden="true"
                  className="h-px w-5 bg-solar-yellow sm:w-7"
                />
                {content.eyebrow}
              </p>
              <h2 className="mt-3.5 max-w-xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:mt-4 sm:text-4xl lg:text-[3.25rem]">
                {content.headline}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-5 sm:text-base lg:text-lg">
                {content.description}
              </p>

              {/* Interactive System Capacity Selector (1 kW / 2 kW / 3 kW+) */}
              <div className="mt-7 rounded-2xl border border-white/12 bg-forest-deep/65 p-5 sm:mt-8 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold tracking-[0.14em] text-white/75 uppercase">
                    Select residential capacity
                  </p>
                  <div
                    role="tablist"
                    aria-label="Solar system capacity"
                    className="inline-flex items-center gap-1 rounded-lg bg-white/8 p-1"
                  >
                    {CAPACITY_TIERS.map((tier) => {
                      const isActive = tier.id === activeTier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSelectedTierId(tier.id)}
                          className={`min-h-9 rounded-md px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                            isActive
                              ? "bg-solar-yellow text-forest-deep"
                              : "text-white/75 hover:text-white"
                          }`}
                        >
                          {tier.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Subsidy Readout */}
                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-[11px] font-medium text-white/65">
                      Central subsidy (DBT)
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-solar-yellow sm:text-3xl">
                      {activeTier.centralSubsidy}
                    </p>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <p className="text-[11px] font-medium text-white/65">
                      Odisha top-up (OREDA)
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-solar-lime sm:text-3xl">
                      {activeTier.odishaTopUp}
                    </p>
                  </div>
                </div>

                {/* Animated Subsidy Scale Bar */}
                <div className="mt-4">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-solar-lime to-solar-yellow transition-all duration-300 ease-out"
                      style={{ width: `${activeTier.meterFill}%` }}
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-white/65">
                    {activeTier.combinedNote}
                  </p>
                </div>

                {/* Clean Unboxed Specs Row */}
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-white/80">
                  <span>
                    Typical output:{" "}
                    <strong className="font-semibold tabular-nums text-white">
                      {activeTier.monthlyUnits}/mo
                    </strong>
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>
                    Roof area:{" "}
                    <strong className="font-semibold tabular-nums text-white">
                      {activeTier.roofArea}
                    </strong>
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{activeTier.tag}</span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <a
                href={content.ctaHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3 text-sm font-semibold text-forest-deep transition-all active:scale-[0.98] hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow"
              >
                <span>{content.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <Link
                href="/government-schemes"
                className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-solar-lime hover:decoration-solar-lime sm:justify-start"
              >
                Full Odisha scheme guide
              </Link>
            </div>
          </div>

          {/* Right Column: Editorial Odisha Family Home Solar Photography */}
          <div className="lg:col-span-6" data-home-gsap-reveal>
            <div className="scheme-feature relative h-full min-h-[22rem] overflow-hidden rounded-2xl border border-white/12 bg-forest-deep sm:min-h-[29rem] sm:rounded-3xl">
              <Image
                src="/images/home/odisha-pm-surya-ghar.jpg"
                alt="Modern Indian family home in Odisha with sleek rooftop solar panels in warm golden sunlight"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="scheme-feature-image object-cover object-center"
                data-home-gsap-image-reveal
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/25 to-forest-deep/15"
              />

              {/* Subtle solar emblem watermark ring in top right */}
              <div
                aria-hidden="true"
                className="scheme-sun-orbit pointer-events-none absolute top-5 right-5 h-16 w-16 rounded-full border border-solar-yellow/35 sm:top-7 sm:right-7 sm:h-20 sm:w-20"
              >
                <span className="absolute inset-3.5 rounded-full bg-solar-yellow/85 shadow-[0_0_2.5rem_0.6rem_rgba(244,196,48,0.3)]" />
              </div>

              {/* Quiet unboxed top-left caption (zero pill clutter) */}
              <p className="absolute top-5 left-5 text-[11px] font-semibold tracking-[0.18em] text-white/90 uppercase drop-shadow-sm sm:top-7 sm:left-7 sm:text-xs">
                Odisha residential solar · MNRE &amp; OREDA
              </p>

              {/* Editorial Bottom Card */}
              <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/15 bg-forest-deep/80 p-5 backdrop-blur-xl sm:right-6 sm:bottom-6 sm:left-6 sm:p-6">
                <p lang="or" className="odia-text text-xs text-solar-yellow sm:text-sm">
                  ଯୋଗ୍ୟ ଘର ପାଇଁ ଛାତ ସୌର ଶକ୍ତି
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                  Built for Odisha DISCOM net metering.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  Supports grid synchronization across TPCODL, TPNODL, TPSODL,
                  and TPWODL with ALMM-compliant modules and simplified
                  approvals up to 10 kW.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline 3-Step Scheme Checklist */}
        <div
          data-home-gsap-reveal
          className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-10 md:grid-cols-3 lg:mt-12"
        >
          {content.points.map((point, index) => (
            <div key={point} className="bg-forest-deep/75 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-semibold tabular-nums text-solar-yellow">
                  0{index + 1}
                </span>
                <Check
                  className="h-4 w-4 text-solar-lime"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:mt-4">
                {point}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-white/55">
          *Odisha state top-up figures depend on active OREDA notifications and
          scheme availability. Always confirm current central and state
          subsidy eligibility directly on{" "}
          <a
            href={content.sourceHref}
            target="_blank"
            rel="noreferrer"
            className="text-white/75 underline decoration-white/30 underline-offset-2 hover:text-solar-yellow"
          >
            {content.sourceLabel}
          </a>
          . DK Solar &amp; Energy is an independent solar service provider, not
          a government agency.
        </p>
      </Container>
    </section>
  );
}
