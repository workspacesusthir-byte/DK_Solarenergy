"use client";

import { useEffect, useRef } from "react";
import type { ProcessContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { registerGsapPlugins } from "@/lib/gsap";

interface HowItWorksSectionProps {
  content: ProcessContent;
}

export function HowItWorksSection({ content }: HowItWorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const context = gsap.context(() => {
      media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const railDesktop = section.querySelector<HTMLElement>(
          "[data-process-rail-x]"
        );
        const railMobile = section.querySelector<HTMLElement>(
          "[data-process-rail-y]"
        );
        const nodes = gsap.utils.toArray<HTMLElement>(
          "[data-process-node]",
          section
        );
        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-process-card]",
          section
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            end: "bottom 72%",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        if (railDesktop) {
          tl.fromTo(
            railDesktop,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, ease: "none", duration: 1 },
            0
          );
        }

        if (railMobile) {
          tl.fromTo(
            railMobile,
            { scaleY: 0, transformOrigin: "top center" },
            { scaleY: 1, ease: "none", duration: 1 },
            0
          );
        }

        nodes.forEach((node, index) => {
          tl.fromTo(
            node,
            { scale: 0.85, borderColor: "rgba(13, 38, 28, 0.22)" },
            {
              scale: 1.08,
              borderColor: "#0D261C",
              duration: 0.22,
              ease: "power2.out",
            },
            index * 0.24
          );
        });

        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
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

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-offwhite py-14 text-charcoal sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-end gap-5 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-home-gsap-reveal>
            <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-forest uppercase sm:text-xs">
              <span
                aria-hidden="true"
                className="h-px w-5 bg-solar-yellow sm:w-7"
              />
              {content.eyebrow}
            </p>
            <h2 className="mt-3.5 max-w-2xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-charcoal sm:mt-4 sm:text-4xl lg:text-[3.25rem]">
              {content.headline}
            </h2>
          </div>
          <p
            className="max-w-xl text-sm leading-relaxed text-muted sm:text-base lg:col-span-5 lg:text-lg"
            data-home-gsap-reveal
          >
            {content.description}
          </p>
        </div>

        <div className="relative mt-10 sm:mt-12 lg:mt-14">
          {/* Mobile vertical progress rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-5 left-[13px] w-px bg-charcoal/12 lg:hidden"
          />
          <div
            aria-hidden="true"
            data-process-rail-y
            className="absolute top-3 bottom-5 left-[13px] w-[2px] origin-top bg-gradient-to-b from-forest via-solar-lime to-solar-yellow lg:hidden"
          />

          {/* Desktop horizontal progress rail */}
          <div
            aria-hidden="true"
            className="absolute top-[13px] right-6 left-6 hidden h-px bg-charcoal/12 lg:block"
          />
          <div
            aria-hidden="true"
            data-process-rail-x
            className="absolute top-[13px] right-6 left-6 hidden h-[2px] origin-left bg-gradient-to-r from-forest via-solar-lime to-solar-yellow lg:block"
          />

          <ol className="relative m-0 grid list-none gap-5 p-0 sm:gap-6 lg:grid-cols-4 lg:gap-5">
            {content.steps.map((step) => (
              <li
                key={step.step}
                className="relative pl-10 lg:pt-11 lg:pl-0"
              >
                <span
                  aria-hidden="true"
                  data-process-node
                  className="absolute top-5 left-0 inline-flex h-7 w-7 items-center justify-center rounded-full border border-forest/25 bg-offwhite ring-4 ring-offwhite lg:top-0 lg:left-6"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-solar-yellow" />
                </span>

                <div
                  data-process-card
                  className="flex h-full flex-col rounded-2xl border border-charcoal/10 bg-white p-5 transition-colors duration-200 hover:border-forest/25 sm:p-6"
                >
                  <p className="text-xs font-semibold tabular-nums tracking-[0.12em] text-forest uppercase">
                    {step.step}
                    <span className="mx-2 text-charcoal/25">/</span>
                    <span className="font-medium tracking-normal text-muted normal-case">
                      {step.duration}
                    </span>
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-charcoal sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                  <p className="mt-auto border-t border-charcoal/10 pt-4 text-xs font-semibold text-forest">
                    {step.deliverable}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
