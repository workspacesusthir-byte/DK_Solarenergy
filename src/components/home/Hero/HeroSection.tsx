"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { HeroContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";

interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[96vh] flex-col justify-between overflow-hidden bg-forest-deep pt-24 text-white"
    >
      {/* Parallax Cinematic Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={prefersReduced ? undefined : { y: mediaY, scale: mediaScale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-forest-deep/75 to-forest-deep/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/40"
        />
      </div>

      {/* Main Asymmetrical Hero Content */}
      <div className="relative z-10 flex flex-1 items-center py-16 lg:py-24">
        <Container>
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-sm"
              >
                {content.kicker}
              </motion.p>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-6 font-display text-[clamp(3rem,6.6vw,6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
              >
                <span className="block">{content.headlineTop}</span>
                <span className="mt-1 block bg-gradient-to-r from-solar-yellow via-[#FFE074] to-solar-lime bg-clip-text text-transparent">
                  {content.headlineHighlight}
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
              >
                {content.supportingText}
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.34,
                  ease: [0.16, 1, 0.3, 1],
                }}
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
              </motion.div>
            </div>

            {/* Floating Glassmorphic Information Panels */}
            <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col">
              {content.floatingMetrics.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.42 + idx * 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ animationDelay: `${idx * 1.8}s` }}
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
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Minimalist Bottom Scroll Cue */}
      <div className="relative z-10 border-t border-white/10">
        <Container className="flex items-center justify-between py-5 text-xs text-white/65">
          <span>25-Year Output Warranty · Tier-1 N-Type Monocrystalline</span>
          <Link
            href="#about"
            className="group inline-flex items-center gap-2 font-medium text-white/80 transition-colors hover:text-solar-yellow"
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
