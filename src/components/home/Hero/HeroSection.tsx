"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { HeroContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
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

          gsap.from(hero.querySelectorAll("[data-hero-intro]"), {
            autoAlpha: 0,
            y: 28,
            duration: 0.9,
            stagger: 0.12,
            delay: 0.15,
            ease: "power3.out",
          });

          gsap
            .timeline({
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "+=165%",
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(
              background,
              { yPercent: 0, scale: 1 },
              { yPercent: 8, scale: 1.12, ease: "none" },
              0
            )
            .fromTo(
              sun,
              { yPercent: 0, scale: 1 },
              { yPercent: 132, scale: 0.76, ease: "none" },
              0
            )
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
            .to(
              scrollCue,
              { y: -10, autoAlpha: 0, ease: "none" },
              0.68
            )
            .to(transition, { autoAlpha: 1, ease: "none" }, 0.93);
        }
      );

      media.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(hero.querySelectorAll("[data-hero-intro]"), {
            autoAlpha: 0,
            y: 18,
            duration: 0.7,
            stagger: 0.08,
            delay: 0.1,
            ease: "power2.out",
          });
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
      className="hero-cinematic relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest-deep pt-24 text-white"
    >
      <div aria-hidden="true" className="hero-scene absolute inset-0 z-0">
        <div
          data-hero-background
          className="hero-landscape absolute -inset-[8%]"
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_center]"
          />
        </div>

        <div className="hero-atmosphere absolute inset-0" />
        <div data-hero-sun className="hero-sun absolute" />
        <div className="hero-horizon absolute inset-x-0 bottom-0" />

        <div
          data-hero-panels
          className="hero-panels-clip absolute inset-x-[-18%] bottom-[-27%] h-[62%]"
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
          className="pointer-events-none absolute inset-0 bg-offwhite opacity-0"
        />
      </div>

      <div className="relative z-10 flex flex-1 items-center py-16 lg:py-24">
        <Container>
          <div
            data-hero-copy
            className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-8">
              <p
                data-hero-intro
                className="text-xs font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-sm"
              >
                {content.kicker}
              </p>

              <h1
                data-hero-intro
                className="mt-6 font-display text-[clamp(3rem,6.6vw,6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
              >
                <span className="block">{content.headlineTop}</span>
                <span className="mt-1 block bg-gradient-to-r from-solar-yellow via-[#FFE074] to-solar-lime bg-clip-text text-transparent">
                  {content.headlineHighlight}
                </span>
              </h1>

              <p
                data-hero-intro
                className="mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
              >
                {content.supportingText}
              </p>

              <div
                data-hero-intro
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Link
                  href={content.primaryCta.href}
                  className="group inline-flex items-center gap-3 rounded-full bg-solar-yellow px-8 py-4 text-sm font-semibold text-forest-deep whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-solar-yellow-hover hover:shadow-lg hover:shadow-solar-yellow/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow"
                >
                  <span>{content.primaryCta.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href={content.secondaryCta.href}
                  className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-all duration-200 hover:border-white/55 hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{content.secondaryCta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col">
              {content.floatingMetrics.map((metric, index) => (
                <div
                  data-hero-intro
                  key={metric.label}
                  style={{ animationDelay: `${index * 1.8}s` }}
                  className="animate-subtle-float flex-1 rounded-2xl border border-white/15 bg-charcoal/45 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-solar-yellow/40"
                >
                  <p className="text-xs font-medium tracking-wide text-solar-lime">
                    {metric.label}
                  </p>
                  <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-white sm:text-[2.75rem]">
                    <AnimatedCounter
                      value={metric.value}
                      suffix={metric.suffix}
                      decimals={metric.decimals}
                    />
                  </p>
                  {metric.detail ? (
                    <p className="mt-2 text-xs leading-relaxed text-white/65">
                      {metric.detail}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <div
        data-hero-scroll-cue
        className="relative z-10 border-t border-white/15"
      >
        <Container className="flex items-center justify-between py-5 text-xs text-white/75">
          <span>25-Year Output Warranty · Tier-1 N-Type Monocrystalline</span>
          <Link
            href="#about"
            className="group inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-solar-yellow"
          >
            <span>Scroll to Explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </Container>
      </div>
    </section>
  );
}
