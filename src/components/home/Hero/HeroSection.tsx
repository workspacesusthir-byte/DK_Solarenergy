"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HeroContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;
    const { gsap } = registerGsapPlugins();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-media]",
        { scale: 1.06, opacity: 0.85 },
        { scale: 1, opacity: 1, duration: 1.15 }
      )
        .fromTo(
          "[data-hero-reveal]",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          "-=0.85"
        )
        .fromTo(
          "[data-hero-stat]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
          "-=0.4"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[760px] flex-col justify-between overflow-hidden bg-solar-navy pt-20 text-white lg:min-h-[820px]"
    >
      <div className="absolute inset-0">
        <div data-hero-media className="relative h-full w-full will-change-transform">
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-solar-navy-deep/92 via-solar-navy/76 to-solar-navy/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-solar-navy-deep/85 via-transparent to-solar-navy-deep/30"
        />
      </div>

      <div className="relative z-10 flex flex-1 items-center py-20 lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <p
              data-hero-reveal
              className="text-xs font-semibold tracking-[0.16em] text-solar-amber uppercase sm:text-sm"
            >
              {content.kicker}
            </p>

            <h1
              data-hero-reveal
              className="mt-5 font-serif text-[clamp(2.5rem,4.8vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-white"
            >
              {content.headline}
            </h1>

            <p
              data-hero-reveal
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              {content.supportingText}
            </p>

            <div
              data-hero-reveal
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href={content.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg bg-solar-amber px-7 py-3.5 text-sm font-semibold text-solar-navy whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-solar-amber-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-amber"
              >
                {content.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={content.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/60 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {content.secondaryCta.label}
              </Link>
            </div>
          </div>
        </Container>
      </div>

      <div className="relative z-10 border-t border-white/15 bg-solar-navy-deep/75 backdrop-blur-md">
        <Container>
          <dl className="grid grid-cols-2 divide-y divide-white/10 py-6 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:py-7">
            {content.stats.map((stat) => (
              <div
                key={stat.label}
                data-hero-stat
                className="px-2 py-3 first:pl-0 lg:px-6 lg:py-0"
              >
                <dt className="text-xs font-medium text-slate-300">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
