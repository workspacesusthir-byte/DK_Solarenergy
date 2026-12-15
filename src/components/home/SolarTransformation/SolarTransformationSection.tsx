"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { Container } from "@/components/shared/Container/Container";
import { registerGsapPlugins } from "@/lib/gsap";
import type { MediaAsset } from "@/types/content";

interface SolarTransformationSectionProps {
  beforeImage: MediaAsset;
  afterImage: MediaAsset;
}

const ROOF_BENCHMARKS = [
  {
    index: "01",
    metric: "300+",
    unit: "Sunny days / yr",
    detail: "High coastal and inland solar irradiance across Odisha.",
  },
  {
    index: "02",
    metric: "~100",
    unit: "sq.ft per kW",
    detail: "Shadow-free flat RCC terrace area for typical home arrays.",
  },
  {
    index: "03",
    metric: "25 yrs",
    unit: "Output warranty",
    detail: "MNRE & ALMM-compliant panels built for coastal weather.",
  },
];

export function SolarTransformationSection({
  beforeImage,
  afterImage,
}: SolarTransformationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const userInteractedRef = useRef(false);
  const [position, setPosition] = useState(50);

  // Scroll-driven GSAP luminous scan reveal (desktop & mobile) until user drags or taps
  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const { gsap } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const context = gsap.context(() => {
      media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const proxy = { value: 78 };

        gsap.to(proxy, {
          value: 20,
          ease: "none",
          onUpdate: () => {
            if (!userInteractedRef.current) {
              setPosition(Math.round(proxy.value));
            }
          },
          scrollTrigger: {
            trigger: frame,
            start: "top 86%",
            end: "bottom 42%",
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        // Subtle architectural scale settle on the comparison frame
        gsap.fromTo(
          frame,
          { scale: 0.975, autoAlpha: 0.85 },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: frame,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => {
      media?.revert();
      context.revert();
    };
  }, []);

  const setManualPosition = (nextValue: number) => {
    userInteractedRef.current = true;
    setPosition(Math.round(Math.min(92, Math.max(8, nextValue))));
  };

  const updatePositionFromPointer = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;

    const { left, width } = frame.getBoundingClientRect();
    const nextPosition = ((clientX - left) / width) * 100;
    setManualPosition(nextPosition);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePositionFromPointer(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      updatePositionFromPointer(event.clientX);
    }
  };

  const solarRevealPercent = Math.max(0, Math.min(100, 100 - position));

  return (
    <section
      id="solar-transformation"
      ref={sectionRef}
      className="relative overflow-hidden bg-offwhite py-14 text-charcoal sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8rem] h-[22rem] w-[22rem] rounded-full bg-solar-yellow/14 blur-[110px] sm:h-[28rem] sm:w-[28rem]"
        data-home-gsap-parallax
      />

      <Container className="relative z-10">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div data-home-gsap-reveal className="lg:col-span-6">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-forest uppercase sm:text-xs">
              <span
                aria-hidden="true"
                className="h-px w-5 bg-solar-yellow sm:w-7"
              />
              Rooftop solar · Odisha architecture
            </p>
            <h2 className="mt-3.5 max-w-xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-charcoal sm:mt-4 sm:text-4xl lg:text-[3.25rem]">
              One Odisha rooftop.{" "}
              <span className="text-forest-mid">Clean power overhead.</span>
            </h2>
          </div>

          <div
            data-home-gsap-reveal
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="text-sm leading-relaxed text-muted sm:text-base lg:text-lg">
              Scroll to sweep solar across a contemporary Odisha RCC terrace—or
              drag the golden divider yourself to compare an empty roof with an
              engineered solar array.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 sm:mt-6">
              <Link
                href="#quote"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-mid active:scale-[0.98]"
              >
                <span>Plan your roof layout</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="#pm-surya-ghar"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:decoration-forest"
              >
                Explore subsidy tiers
              </Link>
            </div>
          </div>
        </div>

        {/* Architectural Before/After Scroll-Scan Stage */}
        <div
          data-home-gsap-reveal
          className="solar-compare-card mt-8 sm:mt-10 lg:mt-12"
        >
          <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-forest-deep shadow-[0_24px_60px_-34px_rgba(7,23,17,0.4)] sm:rounded-3xl">
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              className="solar-compare-frame relative isolate aspect-[4/3] overflow-hidden select-none sm:aspect-[16/8.6]"
            >
              {/* Before: Empty Odisha RCC Rooftop */}
              <Image
                src={beforeImage.src}
                alt={beforeImage.alt}
                fill
                sizes="(max-width: 640px) 100vw, 92vw"
                className="object-cover object-center"
              />

              {/* After: Engineered Solar Rooftop revealed by scroll scan & drag */}
              <div
                className="solar-compare-after absolute inset-0"
                style={{ clipPath: `inset(0 0 0 ${position}%)` }}
              >
                <Image
                  src={afterImage.src}
                  alt={afterImage.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 92vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-forest-deep/20 via-transparent to-solar-yellow/10"
                />
              </div>

              {/* Subtle top/bottom contrast scrim for crisp caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-forest-deep/55 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-forest-deep/75 via-forest-deep/25 to-transparent"
              />

              {/* Glowing Solar Scan Divider Beam */}
              <div
                className="solar-compare-divider absolute inset-y-0 z-20"
                style={{ left: `${position}%` }}
                aria-hidden="true"
              >
                <span className="solar-compare-beam" />
                <span className="solar-compare-handle">
                  <MoveHorizontal className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
              </div>

              {/* Quiet Editorial Corner Labels (Zero Pill Clutter) */}
              <div className="pointer-events-none absolute top-4 left-4 z-20 sm:top-6 sm:left-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-white/95 uppercase drop-shadow-sm sm:text-xs">
                  Before · Bare RCC terrace
                </p>
              </div>
              <div className="pointer-events-none absolute top-4 right-4 z-20 text-right sm:top-6 sm:right-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-solar-yellow uppercase drop-shadow-sm sm:text-xs">
                  After · Monocrystalline array
                </p>
              </div>

              {/* Bottom Editorial Telemetry Readout */}
              <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-20 flex items-end justify-between gap-4 sm:right-6 sm:bottom-5 sm:left-6">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-solar-lime uppercase sm:text-[11px]">
                    Interactive rooftop preview
                  </p>
                  <p className="mt-0.5 font-display text-sm font-medium text-white sm:text-base">
                    {solarRevealPercent >= 65
                      ? "Solar array active across terrace"
                      : solarRevealPercent <= 25
                      ? "Existing sun-exposed concrete roof"
                      : "Drag across roof to compare"}
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-white/70 uppercase">
                    Solar view
                  </p>
                  <p className="font-display text-lg font-semibold tabular-nums text-solar-yellow">
                    {solarRevealPercent}%
                  </p>
                </div>
              </div>
            </div>

            {/* Integrated Control Bar */}
            <div className="flex flex-col gap-3 border-t border-white/10 bg-forest-deep px-4 py-3.5 text-white sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-4">
              <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-start sm:gap-4">
                <div
                  role="group"
                  aria-label="Preview mode"
                  className="inline-flex items-center gap-1 rounded-lg bg-white/8 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setManualPosition(88)}
                    className={`min-h-9 rounded-md px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                      position >= 75
                        ? "bg-solar-yellow text-forest-deep"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    Bare roof
                  </button>
                  <button
                    type="button"
                    onClick={() => setManualPosition(50)}
                    className={`min-h-9 rounded-md px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                      position > 25 && position < 75
                        ? "bg-solar-yellow text-forest-deep"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    Split
                  </button>
                  <button
                    type="button"
                    onClick={() => setManualPosition(12)}
                    className={`min-h-9 rounded-md px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                      position <= 25
                        ? "bg-solar-yellow text-forest-deep"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    Solar array
                  </button>
                </div>
                <label
                  htmlFor="solar-compare"
                  className="hidden text-xs text-white/65 md:inline"
                >
                  Drag image or slide to inspect
                </label>
              </div>

              <input
                id="solar-compare"
                type="range"
                min="8"
                max="92"
                value={position}
                onChange={(event) => setManualPosition(Number(event.target.value))}
                aria-label="Reveal the illustrative Odisha solar-panel layout"
                aria-valuetext={`Divider at ${position}% from the left; ${solarRevealPercent}% solar layout revealed`}
                className="solar-compare-range min-h-11 w-full sm:w-56 lg:w-64"
              />
            </div>
          </div>
        </div>

        {/* 3-Column Hairline-Divided Odisha Rooftop Benchmarks */}
        <div
          data-home-gsap-reveal
          className="mt-8 grid gap-6 border-t border-charcoal/12 pt-7 sm:mt-10 sm:grid-cols-3 sm:gap-8 sm:pt-9"
        >
          {ROOF_BENCHMARKS.map((item) => (
            <div key={item.index} className="flex flex-col">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-2xl font-semibold tabular-nums tracking-tight text-forest sm:text-3xl">
                  {item.metric}
                </span>
                <span className="text-xs font-semibold tracking-[0.12em] text-forest-mid uppercase">
                  {item.unit}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-charcoal/55">
          Illustrative architectural before-and-after concept for a typical
          Odisha RCC home. Actual panel layout, capacity, and output depend on
          roof orientation, shade analysis, and site inspection.
        </p>
      </Container>
    </section>
  );
}
