"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { ProcessContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

interface HowItWorksSectionProps {
  content: ProcessContent;
}

export function HowItWorksSection({ content }: HowItWorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 60%"],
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
      className="bg-white py-24 lg:py-36"
    >
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {content.description}
            </p>
          </Reveal>
        </div>

        {/* Animated Horizontal Scroll Progress Track */}
        <div className="relative mt-16 hidden lg:block">
          <div className="h-[2px] w-full bg-charcoal/10" />
          <motion.div
            style={
              prefersReduced
                ? { scaleX: 1 }
                : { scaleX: smoothProgress, transformOrigin: "0% 50%" }
            }
            className="absolute inset-y-0 left-0 h-[2px] w-full bg-gradient-to-r from-forest via-solar-lime to-solar-yellow"
          />
        </div>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {content.steps.map((step, index) => {
            const isActive = activeIndex === index;
            return (
              <li key={step.step} className="list-none">
                <Reveal delay={index * 0.08} className="h-full">
                  <div
                    data-home-gsap-reveal
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveIndex(index);
                      }
                    }}
                    className={cn(
                      "group flex h-full cursor-pointer flex-col justify-between rounded-3xl p-7 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
                      isActive
                        ? "bg-forest text-white shadow-xl shadow-forest/15"
                        : "bg-offwhite text-charcoal hover:bg-offwhite/80"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            "font-display text-4xl font-semibold tabular-nums transition-colors",
                            isActive ? "text-solar-yellow" : "text-forest/35"
                          )}
                        >
                          {step.step}
                        </span>
                        <span
                          className={cn(
                            "text-xs font-semibold tabular-nums tracking-wide",
                            isActive ? "text-solar-lime" : "text-muted"
                          )}
                        >
                          {step.duration}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "mt-7 font-display text-2xl font-semibold transition-colors",
                          isActive ? "text-white" : "text-charcoal"
                        )}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-3 text-sm leading-relaxed transition-colors",
                          isActive ? "text-white/75" : "text-muted"
                        )}
                      >
                        {step.description}
                      </p>
                    </div>

                    <p
                      className={cn(
                        "mt-8 border-t pt-4 text-xs font-semibold transition-colors",
                        isActive
                          ? "border-white/15 text-solar-yellow"
                          : "border-charcoal/10 text-forest"
                      )}
                    >
                      {step.deliverable}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
