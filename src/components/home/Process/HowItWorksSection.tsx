"use client";

import { useEffect, useRef } from "react";
import type { ProcessContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

interface HowItWorksSectionProps {
  content: ProcessContent;
}

export function HowItWorksSection({ content }: HowItWorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;
    const { gsap } = registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-process-step]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="border-y border-slate-200/80 bg-solar-mist py-20 lg:py-28"
    >
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          headline={content.headline}
          description={content.description}
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-6 right-8 left-8 hidden h-px bg-slate-300 lg:block"
          />

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {content.steps.map((step) => (
              <li
                key={step.step}
                data-process-step
                className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-solar-navy font-sans text-sm font-semibold tabular-nums text-solar-amber">
                    {step.step}
                  </div>

                  <h3 className="mt-6 font-serif text-xl font-semibold text-solar-navy">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-solar-slate">
                    {step.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-semibold text-solar-green">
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
