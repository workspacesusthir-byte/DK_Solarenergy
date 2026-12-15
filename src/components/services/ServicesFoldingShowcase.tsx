"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import gsap from "gsap";
import { Container } from "@/components/shared/Container/Container";
import { registerGsapPlugins } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface FoldingServiceItem {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLink?: { label: string; href: string };
  image: { src: string; alt: string };
  theme: "deep" | "light" | "forest" | "charcoal";
}

const ODISHA_SERVICES: FoldingServiceItem[] = [
  {
    id: "residential",
    number: "01",
    eyebrow: "Home Rooftops · PM Surya Ghar Ready",
    title: "Residential Rooftop Solar",
    summary:
      "Clean, cyclone-braced rooftop systems engineered for Odisha family homes across TPCODL, TPNODL, TPSODL, and TPWODL — structured to guide you smoothly through PM Surya Ghar subsidy and net metering.",
    metricLabel: "Central DBT Subsidy",
    metricValue: "Up to ₹78,000",
    secondaryMetricLabel: "Solar Loan Option",
    secondaryMetricValue: "~7% Collateral-Free*",
    highlights: [
      "1 kW (₹30k), 2 kW (₹60k), and 3 kW+ (₹78k) PM Surya Ghar DBT support plus Odisha OREDA top-up guidance",
      "ALMM-approved high-efficiency panels with galvanized wind-resistant RCC mounting",
      "End-to-end Odisha DISCOM feasibility, net-meter paperwork, and commissioning support",
      "JanSamarth collateral-free solar loan guidance up to ₹2 Lakhs for eligible homeowners",
    ],
    ctaLabel: "Plan home rooftop solar",
    ctaHref: "/contact?service=Residential%20Solar#quote",
    secondaryLink: {
      label: "Explore PM Surya Ghar guide",
      href: "/government-schemes",
    },
    image: {
      src: "/images/home/odisha-pm-surya-ghar.jpg",
      alt: "Modern Odisha family home with sleek rooftop solar panels under clear sky",
    },
    theme: "deep",
  },
  {
    id: "commercial",
    number: "02",
    eyebrow: "Offices · Hospitals · Schools · Hotels",
    title: "Commercial Solar Solutions",
    summary:
      "Sized around peak daytime tariffs for Odisha clinics, educational campuses, offices, and hospitality buildings — converting unused RCC terraces into predictable daytime energy generation.",
    metricLabel: "OERC Net Metering",
    metricValue: "1 kWp – 500 kWp",
    secondaryMetricLabel: "Primary Advantage",
    secondaryMetricValue: "Daytime Tariff Offset",
    highlights: [
      "Custom load-profile assessment tailored to AC, lighting, and commercial daytime hours",
      "Elevated pergola or flush-mount arrays that keep usable terrace shade intact",
      "Minimal disruption during installation for running campuses, clinics, and offices",
      "Smart inverter telemetry for transparent daily kWh generation tracking",
    ],
    ctaLabel: "Request commercial assessment",
    ctaHref: "/contact?service=Commercial%20Solar#quote",
    image: {
      src: "/images/home/odisha-commercial-solar.jpg",
      alt: "Commercial building rooftop in Odisha fitted with neat solar panel rows",
    },
    theme: "light",
  },
  {
    id: "industrial",
    number: "03",
    eyebrow: "Factories · Cold Storages · Warehouses",
    title: "Industrial Solar Systems",
    summary:
      "High-output metal-shed and RCC solar plants designed for manufacturing units, cold storages, rice mills, and logistics hubs across Bhubaneswar, Cuttack, Rourkela, Jharsuguda, and Sambalpur.",
    metricLabel: "Structural Rating",
    metricValue: "Odisha Wind-Load Ready",
    secondaryMetricLabel: "Roof Types",
    secondaryMetricValue: "Metal Shed & RCC",
    highlights: [
      "Non-penetrating standing-seam or leak-proof industrial shed mounting systems",
      "High-efficiency Mono-PERC / TOPCon modules engineered for Odisha summer heat",
      "Clear transformer, switchgear, and DISCOM synchronization planning from day one",
      "Guidance on checking Invest Odisha IPR 2022 eligibility for qualifying projects",
    ],
    ctaLabel: "Discuss industrial capacity",
    ctaHref: "/contact?service=Industrial%20Solar#quote",
    secondaryLink: {
      label: "View policy routes",
      href: "/government-schemes#scheme-guides",
    },
    image: {
      src: "/images/home/odisha-industrial-solar.jpg",
      alt: "Large industrial warehouse facility in Odisha with expansive rooftop solar array",
    },
    theme: "forest",
  },
  {
    id: "maintenance",
    number: "04",
    eyebrow: "Coastal & Monsoon Care · Long-Term Output",
    title: "Solar Maintenance & Care",
    summary:
      "Protect your solar investment through Odisha’s coastal humidity, summer dust, and monsoon seasons with structured preventative inspections, electrical health audits, and responsive warranty support.",
    metricLabel: "Service Coverage",
    metricValue: "All 4 Odisha DISCOMs",
    secondaryMetricLabel: "Inspection Scope",
    secondaryMetricValue: "Mechanical & Electrical",
    highlights: [
      "Scheduled panel cleaning, anti-corrosion fastener checks, and earthing verification",
      "Inverter firmware, string voltage, and thermal hotspot diagnostics",
      "Pre-monsoon structural tightening and post-storm safety inspections",
      "Dedicated troubleshooting for net-meter billing discrepancies and OEM warranty claims",
    ],
    ctaLabel: "Schedule a solar health check",
    ctaHref: "/contact?service=Solar%20Maintenance%20%26%20Care#quote",
    image: {
      src: "/images/home/odisha-solar-maintenance.jpg",
      alt: "Solar engineer inspecting a clean rooftop solar panel system in Odisha",
    },
    theme: "charcoal",
  },
];

const STICKY_TOP_CLASSES = [
  "top-[4.5rem] sm:top-[5.25rem] lg:top-[5.75rem]",
  "top-[5rem] sm:top-[6rem] lg:top-[6.75rem]",
  "top-[5.5rem] sm:top-[6.75rem] lg:top-[7.75rem]",
  "top-[6rem] sm:top-[7.5rem] lg:top-[8.75rem]",
];

export function ServicesFoldingShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const wrappers = gsap.utils.toArray<HTMLElement>("[data-fold-wrapper]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-fold-card]");

      wrappers.forEach((wrapper, idx) => {
        const card = cards[idx];
        const media = card?.querySelector<HTMLElement>("[data-fold-media]");

        // Track active chapter indicator
        gsap.to(wrapper, {
          scrollTrigger: {
            trigger: wrapper,
            start: "top 52%",
            end: "bottom 48%",
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          },
        });

        // Subtle image entrance scale as each card rises into focus
        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.07 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top 92%",
                end: "top 24%",
                scrub: 0.65,
              },
            }
          );
        }

        // Fold & recede card `idx` smoothly as card `idx + 1` rises over it
        const nextWrapper = wrappers[idx + 1];
        if (!card || !nextWrapper) return;

        const veil = card.querySelector<HTMLElement>("[data-fold-veil]");

        gsap.fromTo(
          card,
          { scale: 1, y: 0 },
          {
            scale: 0.935,
            y: -14,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: nextWrapper,
              start: "top 88%",
              end: "top 20%",
              scrub: 0.6,
            },
          }
        );

        if (veil) {
          gsap.fromTo(
            veil,
            { opacity: 0 },
            {
              opacity: 0.34,
              ease: "none",
              scrollTrigger: {
                trigger: nextWrapper,
                start: "top 88%",
                end: "top 20%",
                scrub: 0.6,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToCard = (id: string) => {
    const el = document.getElementById(`service-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-x-clip bg-offwhite py-16 text-charcoal sm:py-24 lg:py-28"
    >
      <Container>
        {/* Unified Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-charcoal/10 pb-8 sm:pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-forest uppercase sm:text-xs">
              <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
              <span>Odisha Solar Services · 01 — 04</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-charcoal sm:text-4xl lg:text-[3.25rem]">
              Four clear pathways.{" "}
              <span className="text-forest-mid">Engineered for your roof.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Scroll through each solar pathway below. Every system is sized
              around Odisha irradiance, wind loads, and local DISCOM rules.
            </p>
            {/* Interactive Chapter Strip */}
            <div
              role="navigation"
              aria-label="Jump to service"
              className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-charcoal/10 pt-4 text-xs"
            >
              {ODISHA_SERVICES.map((item, idx) => {
                const isCurrent = activeIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToCard(item.id)}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 font-medium transition-colors",
                      isCurrent
                        ? "font-semibold text-forest"
                        : "text-muted hover:text-charcoal"
                    )}
                  >
                    <span
                      className={cn(
                        "font-display tabular-nums",
                        isCurrent ? "text-solar-yellow-hover" : "text-charcoal/40"
                      )}
                    >
                      {item.number}
                    </span>
                    <span>{item.title.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Folding / Stacking Scroll Cards */}
        <div className="relative mt-10 space-y-8 sm:mt-14 sm:space-y-12 lg:space-y-16">
          {ODISHA_SERVICES.map((service, index) => {
            const isLight = service.theme === "light";
            const surfaceClass =
              service.theme === "deep"
                ? "bg-forest-deep text-white border border-white/10"
                : service.theme === "light"
                  ? "bg-white text-charcoal border border-charcoal/12"
                  : service.theme === "forest"
                    ? "bg-forest text-white border border-white/12"
                    : "bg-charcoal text-white border border-white/10";

            return (
              <div
                key={service.id}
                id={`service-${service.id}`}
                data-fold-wrapper=""
                className={cn(
                  "sticky scroll-mt-24 will-change-transform",
                  STICKY_TOP_CLASSES[index]
                )}
                style={{ zIndex: 10 + index }}
              >
                <article
                  data-fold-card=""
                  className={cn(
                    "relative overflow-hidden rounded-[1.5rem] shadow-[0_24px_60px_-24px_rgba(7,23,17,0.34)] transition-shadow sm:rounded-[2rem]",
                    surfaceClass
                  )}
                >
                  {/* Dimming veil scrubbed by GSAP as next card folds over */}
                  <div
                    data-fold-veil=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-forest-deep opacity-0"
                  />

                  <div className="grid items-stretch lg:grid-cols-12">
                    {/* Visual Column */}
                    <div
                      className={cn(
                        "relative aspect-[16/10] overflow-hidden sm:aspect-[16/9] lg:col-span-5 lg:aspect-auto lg:min-h-[30rem]",
                        index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                      )}
                    >
                      <div
                        data-fold-media=""
                        className="relative h-full w-full will-change-transform"
                      >
                        <Image
                          src={service.image.src}
                          alt={service.image.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 44vw"
                          className="object-cover"
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-forest-deep/15"
                      />
                      {/* Clean unboxed chapter number on photo */}
                      <div className="absolute top-5 left-5 flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-white uppercase">
                        <span className="font-display text-sm tabular-nums text-solar-yellow">
                          {service.number}
                        </span>
                        <span className="h-px w-4 bg-white/40" aria-hidden="true" />
                        <span className="text-white/85">04</span>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div
                      className={cn(
                        "flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-11 xl:p-12",
                        index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                      )}
                    >
                      <div>
                        <div
                          className={cn(
                            "flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase",
                            isLight ? "text-forest" : "text-solar-lime"
                          )}
                        >
                          <span
                            className="h-px w-5 bg-solar-yellow"
                            aria-hidden="true"
                          />
                          <span>{service.eyebrow}</span>
                        </div>

                        <h3 className="mt-3.5 font-display text-2xl font-semibold leading-[1.1] tracking-tight sm:text-3xl lg:text-[2.35rem]">
                          {service.title}
                        </h3>

                        <p
                          className={cn(
                            "mt-3.5 max-w-2xl text-sm leading-relaxed sm:text-base",
                            isLight ? "text-muted" : "text-white/76"
                          )}
                        >
                          {service.summary}
                        </p>

                        {/* Two Crisp Unboxed Key Figures */}
                        <dl
                          className={cn(
                            "mt-6 grid grid-cols-2 gap-4 border-y py-4 sm:gap-8 sm:py-5",
                            isLight ? "border-charcoal/10" : "border-white/12"
                          )}
                        >
                          <div>
                            <dt
                              className={cn(
                                "text-[11px] font-semibold tracking-[0.14em] uppercase",
                                isLight ? "text-muted" : "text-white/55"
                              )}
                            >
                              {service.metricLabel}
                            </dt>
                            <dd
                              className={cn(
                                "mt-1 font-display text-lg font-semibold tabular-nums sm:text-xl",
                                isLight ? "text-forest" : "text-solar-yellow"
                              )}
                            >
                              {service.metricValue}
                            </dd>
                          </div>
                          <div>
                            <dt
                              className={cn(
                                "text-[11px] font-semibold tracking-[0.14em] uppercase",
                                isLight ? "text-muted" : "text-white/55"
                              )}
                            >
                              {service.secondaryMetricLabel}
                            </dt>
                            <dd
                              className={cn(
                                "mt-1 font-display text-lg font-semibold tabular-nums sm:text-xl",
                                isLight ? "text-charcoal" : "text-white"
                              )}
                            >
                              {service.secondaryMetricValue}
                            </dd>
                          </div>
                        </dl>

                        {/* Practical Odisha Checklist */}
                        <ul className="mt-5 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3">
                          {service.highlights.map((point) => (
                            <li
                              key={point}
                              className={cn(
                                "flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm",
                                isLight ? "text-charcoal/80" : "text-white/80"
                              )}
                            >
                              <Check
                                className={cn(
                                  "mt-0.5 h-4 w-4 shrink-0",
                                  isLight ? "text-forest" : "text-solar-yellow"
                                )}
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Row */}
                      <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                        <Link
                          href={service.ctaHref}
                          className={cn(
                            "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98]",
                            isLight
                              ? "bg-forest text-white hover:bg-forest-mid"
                              : "bg-solar-yellow text-forest-deep hover:bg-solar-yellow-hover"
                          )}
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>

                        {service.secondaryLink ? (
                          <Link
                            href={service.secondaryLink.href}
                            className={cn(
                              "group inline-flex min-h-11 items-center justify-center gap-1.5 text-sm font-semibold transition-colors sm:justify-start",
                              isLight
                                ? "text-forest hover:text-forest-mid"
                                : "text-white/85 hover:text-solar-yellow"
                            )}
                          >
                            <span>{service.secondaryLink.label}</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <p className="mt-8 max-w-4xl text-xs leading-relaxed text-muted">
          *PM Surya Ghar DBT subsidies, Odisha OREDA top-up incentives, and
          collateral-free solar loan terms (~7% via JanSamarth / empanelled
          banks) are subject to prevailing government guidelines and DISCOM /
          lender eligibility.
        </p>
      </Container>
    </section>
  );
}
