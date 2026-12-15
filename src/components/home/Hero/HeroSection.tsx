"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { HeroContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { registerGsapPlugins } from "@/lib/gsap";

interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const { gsap } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const context = gsap.context(() => {
      media = gsap.matchMedia();

      // Shared intro. fromTo hides items immediately (no flash of visible
      // content) and clears inline styles when finished.
      const playIntro = (isDesktop: boolean) => {
        const items = hero.querySelectorAll<HTMLElement>("[data-hero-intro]");
        const rule = hero.querySelector<HTMLElement>("[data-hero-rule]");
        const arrow = hero.querySelector<HTMLElement>("[data-hero-arrow]");

        const intro = gsap.timeline({
          delay: isDesktop ? 0.15 : 0.1,
          defaults: { ease: isDesktop ? "power3.out" : "power2.out" },
        });

        intro.fromTo(
          items,
          { autoAlpha: 0, y: isDesktop ? 28 : 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: isDesktop ? 0.9 : 0.7,
            stagger: isDesktop ? 0.12 : 0.08,
            clearProps: "opacity,visibility,transform",
          },
          0
        );

        if (rule) {
          intro.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.8,
              clearProps: "transform,transformOrigin",
            },
            0.05
          );
        }

        if (arrow) {
          gsap.to(arrow, {
            y: 4,
            duration: 1.1,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: 1.4,
          });
        }
      };

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const sun = hero.querySelector<HTMLElement>("[data-hero-sun]");
          const background = hero.querySelector<HTMLElement>(
            "[data-hero-background]"
          );
          const panels = hero.querySelector<HTMLElement>(
            "[data-hero-panels]"
          );
          const copy = hero.querySelector<HTMLElement>("[data-hero-copy]");
          const scrollCue = hero.querySelector<HTMLElement>(
            "[data-hero-scroll-cue]"
          );
          const transition = hero.querySelector<HTMLElement>(
            "[data-hero-transition]"
          );
          if (!sun || !background || !panels || !copy || !scrollCue || !transition) {
            return;
          }

          playIntro(true);

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "+=165%",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          const sunRays = hero.querySelector<HTMLElement>("[data-hero-sun-rays]");

          // Refined sun-to-panel scroll choreography
          timeline
            .fromTo(
              background,
              { yPercent: 0, scale: 1 },
              { yPercent: 8, scale: 1.12, ease: "none" },
              0
            )
            .fromTo(
              sun,
              { yPercent: 0, scale: 1 },
              { yPercent: 118, scale: 0.82, ease: "none" },
              0
            );

          if (sunRays) {
            timeline.to(sunRays, { rotate: 45, svgOrigin: "120 120", ease: "none" }, 0);
          }

          timeline
            .fromTo(
              panels,
              {
                clipPath: "inset(100% 0% 0% 0% round 1.25rem)",
                yPercent: 12,
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
                yPercent: 0,
                ease: "none",
              },
              0.12
            )
            .to(copy, { yPercent: -14, autoAlpha: 0, ease: "none" }, 0.72)
            .to(scrollCue, { y: -10, autoAlpha: 0, ease: "none" }, 0.68)
            .to(transition, { autoAlpha: 0.38, ease: "none" }, 0.93);
        }
      );

      media.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          const sun = hero.querySelector<HTMLElement>("[data-hero-sun]");
          const background = hero.querySelector<HTMLElement>(
            "[data-hero-background]"
          );
          const panels = hero.querySelector<HTMLElement>(
            "[data-hero-panels]"
          );
          const copy = hero.querySelector<HTMLElement>("[data-hero-copy]");
          const scrollCue = hero.querySelector<HTMLElement>(
            "[data-hero-scroll-cue]"
          );
          const transition = hero.querySelector<HTMLElement>(
            "[data-hero-transition]"
          );

          playIntro(false);

          if (!sun || !background || !panels || !copy || !scrollCue || !transition) {
            return;
          }

          const sunRays = hero.querySelector<HTMLElement>("[data-hero-sun-rays]");

          // Subtle entrance for the solar emblem on mobile load
          gsap.fromTo(
            sun,
            { scale: 0.86, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 1,
              ease: "power2.out",
            }
          );

          // Fluid scroll-scrubbed animation on mobile (no pin trap on touch devices)
          const mobileTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom 15%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });

          mobileTimeline
            .fromTo(
              background,
              { yPercent: 0, scale: 1 },
              { yPercent: 7, scale: 1.09, ease: "none" },
              0
            )
            .fromTo(
              sun,
              { yPercent: 0, scale: 1 },
              { yPercent: 86, scale: 0.82, ease: "none" },
              0
            );

          if (sunRays) {
            mobileTimeline.to(sunRays, { rotate: 38, svgOrigin: "120 120", ease: "none" }, 0);
          }

          mobileTimeline
            .fromTo(
              panels,
              {
                clipPath: "inset(58% 0% 0% 0% round 1rem)",
                yPercent: 10,
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 1rem)",
                yPercent: 0,
                ease: "none",
              },
              0.05
            )
            .to(copy, { yPercent: -8, autoAlpha: 0.25, ease: "none" }, 0.55)
            .to(scrollCue, { y: -8, autoAlpha: 0, ease: "none" }, 0.45)
            .to(transition, { autoAlpha: 0.42, ease: "none" }, 0.75);
        }
      );
    }, hero);

    return () => {
      media?.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="hero-cinematic relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest-deep pt-16 text-white sm:pt-18 lg:pt-20"
    >
      <div aria-hidden="true" className="hero-scene absolute inset-0 z-0">
        <div
          data-hero-background
          className="hero-landscape absolute -inset-[8%] will-change-transform"
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[64%_center] sm:object-[62%_center]"
          />
        </div>

        <div className="hero-atmosphere absolute inset-0" />

        <div
          data-hero-sun
          className="hero-sun pointer-events-none absolute will-change-transform"
        >
          {/* Ambient solar corona bloom */}
          <span className="hero-sun-corona" />
          {/* Expanding irradiance pulse waves */}
          <span className="hero-sun-pulse hero-sun-pulse-1" />
          <span className="hero-sun-pulse hero-sun-pulse-2" />
          {/* Soft rotating sunlight flare */}
          <span className="hero-sun-flare" />

          {/* Architectural solar heliostat & azimuth rings */}
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="hero-sun-svg h-full w-full overflow-visible"
          >
            <defs>
              <radialGradient id="heroSunCoreGrad" cx="38%" cy="34%" r="65%">
                <stop offset="0%" stopColor="#FFFDF0" />
                <stop offset="35%" stopColor="#FFE074" />
                <stop offset="75%" stopColor="#F4C430" />
                <stop offset="100%" stopColor="#E49A28" />
              </radialGradient>
              <linearGradient id="heroRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFE68C" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#B7E45C" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#F4C430" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            {/* Outer solar azimuth compass ring (slow clockwise orbit) */}
            <g className="hero-sun-orbit-outer">
              <circle
                cx="120"
                cy="120"
                r="108"
                stroke="url(#heroRingGrad)"
                strokeWidth="1"
                strokeDasharray="4 7"
              />
              {Array.from({ length: 12 }, (_, idx) => {
                const angle = idx * 30;
                const isCardinal = idx % 3 === 0;
                return (
                  <line
                    key={angle}
                    x1="120"
                    y1={isCardinal ? "6" : "10"}
                    x2="120"
                    y2={isCardinal ? "19" : "16"}
                    stroke={isCardinal ? "#F4C430" : "#FFF6CF"}
                    strokeOpacity={isCardinal ? "0.8" : "0.35"}
                    strokeWidth={isCardinal ? "1.6" : "1"}
                    strokeLinecap="round"
                    transform={`rotate(${angle} 120 120)`}
                  />
                );
              })}
              <circle cx="120" cy="12" r="3.2" fill="#F4C430" />
              <circle cx="120" cy="228" r="2.2" fill="#B7E45C" fillOpacity="0.85" />
            </g>

            {/* Middle orbital track with travelling solar energy node */}
            <g className="hero-sun-orbit-inner">
              <circle
                cx="120"
                cy="120"
                r="82"
                stroke="#FFF6CF"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <path
                d="M 120 38 A 82 82 0 0 1 198 94"
                stroke="#F4C430"
                strokeOpacity="0.7"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M 120 202 A 82 82 0 0 1 48 160"
                stroke="#B7E45C"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="198" cy="94" r="3.5" fill="#FFF6CF" />
              <circle cx="48" cy="160" r="2.8" fill="#B7E45C" />
            </g>

            {/* Scroll-coupled solar ray crown */}
            <g data-hero-sun-rays="" className="hero-sun-rays">
              {Array.from({ length: 16 }, (_, idx) => {
                const angle = idx * 22.5;
                const isLong = idx % 2 === 0;
                return (
                  <line
                    key={angle}
                    x1="120"
                    y1={isLong ? "54" : "60"}
                    x2="120"
                    y2="71"
                    stroke="#FFE68C"
                    strokeOpacity={isLong ? "0.78" : "0.42"}
                    strokeWidth={isLong ? "1.8" : "1.1"}
                    strokeLinecap="round"
                    transform={`rotate(${angle} 120 120)`}
                  />
                );
              })}
            </g>

            {/* Delicate refraction halo around compact sun core */}
            <circle
              cx="120"
              cy="120"
              r="46"
              stroke="#FFF6CF"
              strokeOpacity="0.32"
              strokeWidth="1"
            />
            {/* Compact luminous solar core */}
            <circle cx="120" cy="120" r="38" fill="url(#heroSunCoreGrad)" />
            {/* Crisp specular highlight */}
            <circle cx="109" cy="108" r="11" fill="#FFFFFF" fillOpacity="0.42" />
          </svg>
        </div>
        <div className="hero-horizon absolute inset-x-0 bottom-0" />

        <div
          data-hero-panels
          className="hero-panels-clip absolute will-change-[clip-path,transform]"
        >
          <div className="hero-panel-field">
            {Array.from({ length: 18 }, (_, index) => (
              <span className="hero-panel-cell" key={index} />
            ))}
          </div>
        </div>

        <div className="hero-vignette absolute inset-0" />
        <div
          data-hero-transition
          className="pointer-events-none absolute inset-0 bg-forest-deep opacity-0"
        />
      </div>

      <div className="relative z-10 flex flex-1 items-center py-5 sm:py-7 lg:py-8">
        <Container>
          <div
            data-hero-copy
            className="grid items-end gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-8">
              <p
                data-hero-intro
                className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase sm:gap-3 sm:text-xs sm:tracking-[0.2em]"
              >
                <span
                  aria-hidden="true"
                  data-hero-rule
                  className="h-px w-6 bg-solar-yellow sm:w-8"
                />
                {content.kicker}
              </p>

              <h1
                id="hero-heading"
                data-hero-intro
                className="mt-3.5 max-w-4xl font-display text-[clamp(2.2rem,4.9vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.04em] text-white sm:mt-4 sm:leading-[1.02] sm:tracking-[-0.045em]"
              >
                <span className="block">{content.headlineTop}</span>
                <span className="mt-1 block text-solar-yellow sm:mt-1.5">
                  {content.headlineHighlight}
                </span>
              </h1>

              <p
                data-hero-intro
                className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base lg:text-[1.0625rem]"
              >
                {content.supportingText}
              </p>

              <div
                data-hero-intro
                className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
              >
                <Link
                  href={content.primaryCta.href}
                  className="group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3 text-sm font-semibold text-forest-deep whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow sm:min-h-12 sm:px-6 sm:py-3.5"
                >
                  <span>{content.primaryCta.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href={content.secondaryCta.href}
                  className="group inline-flex min-h-11 items-center justify-center gap-2 border-b border-white/50 px-1 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-solar-yellow hover:text-solar-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:justify-start sm:py-2.5"
                >
                  <span>{content.secondaryCta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <ul
              role="list"
              className="grid grid-cols-2 gap-4 rounded-xl border border-white/15 bg-forest-deep/50 p-4 backdrop-blur-sm sm:gap-5 sm:p-5 lg:col-span-4 lg:grid-cols-1 lg:gap-0 lg:bg-forest-deep/40 lg:p-5"
            >
              {content.floatingHighlights.map((highlight, index) => (
                <li
                  data-hero-intro
                  key={highlight.label}
                  className={`py-0.5 sm:py-1.5 ${
                    index > 0
                      ? "border-l border-white/15 pl-4 sm:pl-5 lg:mt-3.5 lg:border-t lg:border-l-0 lg:pt-3.5 lg:pl-0"
                      : ""
                  }`}
                >
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-solar-lime uppercase sm:text-[11px]">
                    {highlight.label}
                  </p>
                  <p className="mt-1 max-w-xs font-display text-sm font-medium leading-snug text-white sm:mt-1.5 sm:text-base">
                    {highlight.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>

      <div
        data-hero-scroll-cue
        className="relative z-10 border-t border-white/15"
      >
        <Container className="flex items-center justify-between gap-4 py-3 pr-18 text-xs text-white/75 sm:py-3.5 sm:pr-6 lg:pr-10">
          <span lang="or" className="odia-text truncate text-xs text-white/85 sm:text-sm">
            ସୂର୍ଯ୍ୟରୁ ଶକ୍ତି, ଘରେ ଆଲୋକ
          </span>
          <Link
            href="#about"
            className="group inline-flex min-h-9 shrink-0 items-center gap-1.5 font-medium text-white whitespace-nowrap transition-colors hover:text-solar-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-2"
          >
            <span>Scroll to Explore</span>
            <span data-hero-arrow className="inline-flex" aria-hidden="true">
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
          </Link>
        </Container>
      </div>

    </section>
  );
}