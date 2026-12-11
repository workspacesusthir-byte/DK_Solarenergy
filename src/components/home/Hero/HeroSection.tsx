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

          // Original sun-down / parallax / panel timings, unchanged.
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
            .to(scrollCue, { y: -10, autoAlpha: 0, ease: "none" }, 0.68);
          timeline.to(transition, { autoAlpha: 0.38, ease: "none" }, 0.93);
        }
      );

      media.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          playIntro(false);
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
      className="hero-cinematic relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest-deep pt-24 text-white"
    >
      <div aria-hidden="true" className="hero-scene absolute inset-0 z-0">
        <div
          data-hero-background
          className="hero-landscape absolute -inset-[8%] md:will-change-transform"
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

        <div
          data-hero-sun
          className="hero-sun absolute md:will-change-transform"
        />
        <div className="hero-horizon absolute inset-x-0 bottom-0" />

        <div
          data-hero-panels
          className="hero-panels-clip absolute inset-x-[-18%] bottom-[-27%] h-[62%] md:will-change-[clip-path,transform]"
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

      <div className="relative z-10 flex flex-1 items-center py-12 lg:py-16">
        <Container>
          <div
            data-hero-copy
            className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-8">
              <p
                data-hero-intro
                className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-sm"
              >
                <span
                  aria-hidden="true"
                  data-hero-rule
                  className="h-px w-8 bg-solar-yellow"
                />
                {content.kicker}
              </p>

              <h1
                id="hero-heading"
                data-hero-intro
                className="mt-7 max-w-5xl font-display text-[clamp(3.2rem,7.2vw,7.4rem)] font-medium leading-[0.94] tracking-[-0.055em] text-white"
              >
                <span className="block">{content.headlineTop}</span>
                <span className="mt-2 block text-solar-yellow">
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
                  className="group inline-flex items-center gap-3 rounded-sm bg-solar-yellow px-7 py-4 text-sm font-semibold text-forest-deep whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow"
                >
                  <span>{content.primaryCta.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href={content.secondaryCta.href}
                  className="group inline-flex items-center gap-2 border-b border-white/50 px-1 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-solar-yellow hover:text-solar-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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
              className="grid grid-cols-2 gap-5 border-t border-white/25 pt-5 sm:gap-7 lg:col-span-4 lg:grid-cols-1 lg:gap-0 lg:rounded-xl lg:border lg:border-white/15 lg:bg-forest-deep/40 lg:p-6"
            >
              {content.floatingHighlights.map((highlight, index) => (
                <li
                  data-hero-intro
                  key={highlight.label}
                  className={`py-2 ${index > 0 ? "lg:border-t lg:border-white/20 lg:pt-5" : ""}`}
                >
                  <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-solar-lime uppercase sm:text-xs">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-solar-yellow"
                    />
                    {highlight.label}
                  </p>
                  <p className="mt-2 max-w-xs font-display text-base font-medium leading-snug text-white sm:text-lg">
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
        <Container className="flex items-center justify-between py-5 text-xs text-white/75">
          <span lang="or" className="odia-text text-sm text-white/85">
            ସୂର୍ଯ୍ୟରୁ ଶକ୍ତି, ଘରେ ଆଲୋକ
          </span>
          <Link
            href="#about"
            className="group inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-solar-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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