"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { ProcessContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";

interface HowItWorksSectionProps {
  content: ProcessContent;
}

export function HowItWorksSection({ content }: HowItWorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      ref={sectionRef}
      className="overflow-hidden bg-white py-24 lg:py-36"
    >
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-home-gsap-reveal>
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
            />
          </div>
          <p
            className="max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:col-span-5"
            data-home-gsap-reveal
          >
            {content.description}
          </p>
        </div>

        <div className="relative mt-14 lg:mt-20">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-5 left-[13px] w-px bg-charcoal/12 lg:hidden"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReduced ? 1 : smoothProgress }}
            className="absolute top-3 bottom-5 left-[13px] w-px origin-top bg-gradient-to-b from-forest via-solar-lime to-solar-yellow lg:hidden"
          />

          <div
            aria-hidden="true"
            className="absolute top-[13px] right-6 left-6 hidden h-px bg-charcoal/12 lg:block"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: prefersReduced ? 1 : smoothProgress,
              transformOrigin: "0% 50%",
            }}
            className="absolute top-[13px] right-6 left-6 hidden h-px origin-left bg-gradient-to-r from-forest via-solar-lime to-solar-yellow lg:block"
          />

          <ol className="relative m-0 grid list-none gap-8 p-0 lg:grid-cols-4 lg:gap-0">
            {content.steps.map((step) => (
              <li
                key={step.step}
                className="relative pl-10 lg:px-6 lg:pt-12 lg:pl-6"
                data-home-gsap-reveal
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 inline-flex h-7 w-7 items-center justify-center rounded-full border border-forest/25 bg-white ring-4 ring-white lg:left-6"
                >
                  <span className="h-2 w-2 rounded-full bg-solar-yellow" />
                </span>

                <p className="text-xs font-semibold tracking-[0.12em] text-forest uppercase">
                  {step.step}
                  <span className="mx-2 text-charcoal/25">/</span>
                  <span className="font-medium tracking-normal text-muted normal-case">
                    {step.duration}
                  </span>
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-charcoal sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
                  {step.description}
                </p>
                <p className="mt-5 border-t border-charcoal/12 pt-4 text-xs font-semibold text-forest">
                  {step.deliverable}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
