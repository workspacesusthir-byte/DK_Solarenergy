"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Landmark, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { Container } from "@/components/shared/Container/Container";
import { registerGsapPlugins } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface SubsidyTier {
  id: string;
  label: string;
  capacityLabel: string;
  centralSubsidy: string;
  odishaTopUp: string;
  monthlyUnits: string;
  roofArea: string;
  idealFor: string;
}

const SUBSIDY_TIERS: SubsidyTier[] = [
  {
    id: "1kw",
    label: "1 kW",
    capacityLabel: "1 kW Rooftop System",
    centralSubsidy: "₹30,000",
    odishaTopUp: "Up to ₹25,000*",
    monthlyUnits: "~120 – 130 units",
    roofArea: "~100 sq.ft",
    idealFor: "Compact Odisha homes using 100–150 electricity units/month",
  },
  {
    id: "2kw",
    label: "2 kW",
    capacityLabel: "2 kW Rooftop System",
    centralSubsidy: "₹60,000",
    odishaTopUp: "Up to ₹50,000*",
    monthlyUnits: "~240 – 260 units",
    roofArea: "~200 sq.ft",
    idealFor: "Medium 2–3 BHK homes running fans, fridge, and 1 AC",
  },
  {
    id: "3kw",
    label: "3 kW+",
    capacityLabel: "3 kW & Above System",
    centralSubsidy: "₹78,000",
    odishaTopUp: "Up to ₹60,000*",
    monthlyUnits: "~360 – 400+ units",
    roofArea: "~300 sq.ft",
    idealFor: "Independent homes running multiple ACs & water pumps (max DBT cap)",
  },
];

interface ApplicationStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  checklist: string;
  surface: "white" | "deep" | "forest";
}

const APPLICATION_STEPS: ApplicationStep[] = [
  {
    number: "01",
    phase: "National Portal Registration",
    title: "Register with your Odisha DISCOM consumer number",
    description:
      "Sign up on pmsuryaghar.gov.in by selecting Odisha, your distribution utility (TPCODL, TPNODL, TPSODL, or TPWODL), consumer account number, and mobile OTP.",
    checklist: "Keep your latest electricity bill & Aadhaar-linked mobile handy.",
    surface: "white",
  },
  {
    number: "02",
    phase: "Feasibility Review",
    title: "Submit rooftop solar application & receive feasibility",
    description:
      "Apply for rooftop solar capacity matching your sanctioned load. Under current simplified norms, technical feasibility is streamlined and generally auto-approved for residential systems up to 10 kW.",
    checklist: "Confirm your sanctioned load matches the planned kW capacity.",
    surface: "deep",
  },
  {
    number: "03",
    phase: "Empanelled Installation",
    title: "Install ALMM-approved panels through an empanelled vendor",
    description:
      "Once feasible, install domestic-content ALMM-listed solar panels and a BIS-certified grid-tie or hybrid inverter with cyclone-braced RCC mounting suited for Odisha weather.",
    checklist: "Only ALMM-compliant modules qualify for PM Surya Ghar DBT subsidy.",
    surface: "white",
  },
  {
    number: "04",
    phase: "Net Metering",
    title: "Upload plant details & apply for bi-directional net meter",
    description:
      "Submit module serial numbers, inverter specs, and installation photographs on the portal, then request a net meter under OERC rooftop net-metering regulations (1 kWp–500 kWp).",
    checklist: "Bi-directional meters credit surplus daytime solar back to your bill.",
    surface: "forest",
  },
  {
    number: "05",
    phase: "DISCOM Verification",
    title: "Site inspection & commissioning certificate",
    description:
      "Your local Odisha DISCOM engineer verifies safety earthing, anti-islanding protection, and meter calibration before generating the online commissioning certificate.",
    checklist: "Verify AC/DC surge protection & earthing during inspection.",
    surface: "white",
  },
  {
    number: "06",
    phase: "Direct Benefit Transfer",
    title: "Submit bank details for subsidy disbursement",
    description:
      "Upload a cancelled cheque or bank passbook on the portal after commissioning. Eligible Central DBT subsidy (up to ₹78,000) is transferred directly into the homeowner’s bank account.",
    checklist: "Bank account must match the electricity consumer name on record.",
    surface: "deep",
  },
];

const ODISHA_DISCOMS = [
  { code: "TPCODL", area: "Bhubaneswar, Cuttack, Puri, Nayagarh & Central" },
  { code: "TPNODL", area: "Balasore, Bhadrak, Baripada, Jajpur & North" },
  { code: "TPSODL", area: "Berhampur, Rayagada, Koraput, Jeypore & South" },
  { code: "TPWODL", area: "Sambalpur, Rourkela, Jharsuguda, Balangir & West" },
];

const STEP_STICKY_OFFSETS = [
  "top-[4.75rem] sm:top-[5.5rem]",
  "top-[5.15rem] sm:top-[6rem]",
  "top-[5.55rem] sm:top-[6.5rem]",
  "top-[5.95rem] sm:top-[7rem]",
  "top-[6.35rem] sm:top-[7.5rem]",
  "top-[6.75rem] sm:top-[8rem]",
];

export function SchemeFoldingGuide() {
  const [selectedTierId, setSelectedTierId] = useState<string>("3kw");
  const stepsSectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const activeTier =
    SUBSIDY_TIERS.find((tier) => tier.id === selectedTierId) ??
    SUBSIDY_TIERS[2];

  useEffect(() => {
    const section = stepsSectionRef.current;
    if (!section) return;

    const mediaReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (mediaReduced) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const wrappers = gsap.utils.toArray<HTMLElement>("[data-step-fold-wrap]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-step-fold-card]");

      wrappers.forEach((wrapper, idx) => {
        const card = cards[idx];
        const nextWrapper = wrappers[idx + 1];
        if (!card || !nextWrapper) return;

        const veil = card.querySelector<HTMLElement>("[data-step-fold-veil]");

        gsap.fromTo(
          card,
          { scale: 1, y: 0 },
          {
            scale: 0.945,
            y: -10,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: nextWrapper,
              start: "top 86%",
              end: "top 24%",
              scrub: 0.55,
            },
          }
        );

        if (veil) {
          gsap.fromTo(
            veil,
            { opacity: 0 },
            {
              opacity: 0.24,
              ease: "none",
              scrollTrigger: {
                trigger: nextWrapper,
                start: "top 86%",
                end: "top 24%",
                scrub: 0.55,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Dark Section — Interactive PM Surya Ghar Subsidy & ~7% Loan Explorer */}
      <section
        id="pm-surya-ghar"
        className="scroll-mt-24 bg-forest-deep py-16 text-white sm:py-24 lg:py-28"
      >
        <Container>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>PM Surya Ghar: Muft Bijli Yojana · Odisha</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-4xl lg:text-[3.25rem]">
                Subsidy tiers &amp;{" "}
                <span className="text-solar-yellow">low-interest solar loans.</span>
              </h2>
            </div>

            {/* Interactive Capacity Selector */}
            <div
              role="tablist"
              aria-label="Select rooftop solar capacity"
              className="inline-flex w-full items-center gap-1 rounded-full border border-white/14 bg-white/[0.05] p-1.5 sm:w-auto"
            >
              {SUBSIDY_TIERS.map((tier) => {
                const isSelected = tier.id === selectedTierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTierId(tier.id)}
                    className={cn(
                      "relative min-h-11 flex-1 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:flex-initial sm:px-6 sm:text-sm",
                      isSelected
                        ? "text-forest-deep"
                        : "text-white/75 hover:text-white"
                    )}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="scheme-subsidy-tier-tab"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-solar-yellow"
                      />
                    ) : null}
                    <span className="relative z-10">{tier.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8">
            {/* Subsidy Breakdown Panel */}
            <div className="rounded-[1.5rem] border border-white/12 bg-white/[0.04] p-6 sm:rounded-[2rem] sm:p-8 lg:col-span-7 lg:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {activeTier.capacityLabel}
                </p>
                <p lang="or" className="odia-text text-xs text-solar-yellow sm:text-sm">
                  ଯୋଗ୍ୟ ଓଡ଼ିଶା ଘର ପାଇଁ ଛାତ ସୌର ଶକ୍ତି
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {activeTier.idealFor}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-5 border-y border-white/12 py-6 sm:gap-8">
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                    Central DBT Subsidy
                  </dt>
                  <dd className="mt-1.5 font-display text-3xl font-semibold tabular-nums text-solar-yellow sm:text-4xl">
                    {activeTier.centralSubsidy}
                  </dd>
                  <p className="mt-1 text-xs text-white/60">
                    Credited directly via pmsuryaghar.gov.in
                  </p>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                    Odisha OREDA Top-Up
                  </dt>
                  <dd className="mt-1.5 font-display text-3xl font-semibold tabular-nums text-solar-lime sm:text-4xl">
                    {activeTier.odishaTopUp}
                  </dd>
                  <p className="mt-1 text-xs text-white/60">
                    Subject to active Odisha state notification
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                    Indicative Monthly Output
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-white sm:text-xl">
                    {activeTier.monthlyUnits}
                  </dd>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                    Shade-Free Roof Space
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-white sm:text-xl">
                    {activeTier.roofArea}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href="https://pmsuryaghar.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-solar-yellow px-6 py-3 text-sm font-semibold text-forest-deep transition-all active:scale-[0.98] hover:bg-solar-yellow-hover"
                >
                  <span>Apply on PM Surya Ghar portal</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <Link
                  href="/contact#quote"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 text-sm font-semibold text-white/85 transition-colors hover:text-solar-yellow"
                >
                  <span>Check your roof sizing</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* ~7% Collateral-Free Solar Loan Card */}
            <div className="flex flex-col justify-between rounded-[1.5rem] border border-solar-yellow/25 bg-forest p-6 sm:rounded-[2rem] sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase">
                    JanSamarth · Empanelled Banks
                  </span>
                  <Landmark
                    className="h-5 w-5 text-solar-yellow"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  ~7% Collateral-Free Solar Loans
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Homeowners installing up to 3 kW under PM Surya Ghar can
                  explore low-interest residential rooftop solar financing
                  through participating public &amp; private banks via the
                  JanSamarth portal.
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/12 pt-5">
                  {[
                    "Collateral-free financing up to ₹2 Lakhs (hypothecation of solar plant)",
                    "Low floating rates (~6%–7%+ depending on bank terms)",
                    "Typically nil processing fees on standard residential setups",
                    "Up to 6-month moratorium / repayment holiday available",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/12 pt-5">
                <a
                  href="https://www.jansamarth.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white"
                >
                  <span>Check eligibility on JanSamarth portal</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          <p className="mt-7 max-w-4xl text-xs leading-relaxed text-white/55">
            *Subsidy caps (₹30,000 for 1 kW, ₹60,000 for 2 kW, ₹78,000 for 3 kW
            and above), Odisha state OREDA top-up incentives, and bank solar
            loan interest rates depend on official government notifications and
            applicant eligibility. DK Solar assists with system planning and
            installation steps; approvals are governed strictly by official
            authorities.
          </p>
        </Container>
      </section>

      {/* Light Section — GSAP Folding 6-Step Application Journey + Odisha DISCOMs */}
      <section
        id="application-steps"
        ref={stepsSectionRef}
        className="relative overflow-x-clip bg-offwhite py-16 text-charcoal sm:py-24 lg:py-28"
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Sticky Editorial Overview + DISCOM Coverage */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-forest uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>Step-by-Step Process · 01 — 06</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-charcoal sm:text-4xl lg:text-[3rem]">
                How Odisha homes claim{" "}
                <span className="text-forest-mid">PM Surya Ghar.</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Follow the six official stages from online DISCOM registration
                to bi-directional net metering and Direct Benefit Transfer into
                your bank account.
              </p>

              {/* Odisha DISCOMs & OERC Net-Metering Box */}
              <div className="mt-7 rounded-2xl border border-charcoal/10 bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest uppercase">
                  <ShieldCheck className="h-4 w-4 text-forest" aria-hidden="true" />
                  <span>OERC Net Metering · All 4 Odisha DISCOMs</span>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-charcoal/10 pt-4 sm:grid-cols-2">
                  {ODISHA_DISCOMS.map((discom) => (
                    <div key={discom.code}>
                      <dt className="font-display text-sm font-semibold text-forest">
                        {discom.code}
                      </dt>
                      <dd className="mt-0.5 text-xs leading-relaxed text-muted">
                        {discom.area}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 border-t border-charcoal/10 pt-3.5 text-xs leading-relaxed text-muted">
                  OERC rooftop solar net metering supports 1 kWp – 500 kWp
                  systems, with streamlined feasibility up to 10 kW for
                  residential consumers.
                </p>
              </div>
            </div>

            {/* GSAP Folding 6-Step Stack */}
            <div className="relative space-y-5 sm:space-y-6 lg:col-span-7">
              {APPLICATION_STEPS.map((step, index) => {
                const isDark = step.surface !== "white";
                const cardSurface =
                  step.surface === "deep"
                    ? "bg-forest-deep text-white border border-white/10"
                    : step.surface === "forest"
                      ? "bg-forest text-white border border-white/12"
                      : "bg-white text-charcoal border border-charcoal/10";

                return (
                  <div
                    key={step.number}
                    data-step-fold-wrap=""
                    className={cn(
                      "sticky will-change-transform",
                      STEP_STICKY_OFFSETS[index]
                    )}
                    style={{ zIndex: 10 + index }}
                  >
                    <article
                      data-step-fold-card=""
                      className={cn(
                        "relative overflow-hidden rounded-[1.35rem] p-6 shadow-[0_18px_45px_-22px_rgba(7,23,17,0.22)] sm:rounded-[1.75rem] sm:p-8",
                        cardSurface
                      )}
                    >
                      <div
                        data-step-fold-veil=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 bg-forest-deep opacity-0"
                      />

                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "font-display text-sm font-semibold tabular-nums",
                              isDark ? "text-solar-yellow" : "text-forest"
                            )}
                          >
                            {step.number}
                          </span>
                          <span
                            className={cn(
                              "h-px w-5",
                              isDark ? "bg-solar-yellow/70" : "bg-solar-yellow"
                            )}
                            aria-hidden="true"
                          />
                          <span
                            className={cn(
                              "text-[11px] font-semibold tracking-[0.16em] uppercase",
                              isDark ? "text-solar-lime" : "text-forest"
                            )}
                          >
                            {step.phase}
                          </span>
                        </div>

                        <span
                          className={cn(
                            "font-display text-xs font-medium tabular-nums",
                            isDark ? "text-white/45" : "text-charcoal/40"
                          )}
                        >
                          Step {index + 1} / 6
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                        {step.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-2.5 text-sm leading-relaxed sm:text-base",
                          isDark ? "text-white/76" : "text-muted"
                        )}
                      >
                        {step.description}
                      </p>

                      <div
                        className={cn(
                          "mt-5 flex items-start gap-2.5 border-t pt-4 text-xs sm:text-sm",
                          isDark
                            ? "border-white/12 text-white/85"
                            : "border-charcoal/10 text-charcoal/80"
                        )}
                      >
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            isDark ? "text-solar-yellow" : "text-forest"
                          )}
                          aria-hidden="true"
                        />
                        <span>{step.checklist}</span>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
