"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TestimonialsContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

interface TestimonialsSectionProps {
  content: TestimonialsContent;
}

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const total = content.items.length;
  const activeItem = content.items[activeIndex];

  if (!activeItem) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-forest py-24 text-white lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-1/3 h-[420px] w-[420px] rounded-full bg-solar-lime/10 blur-[130px]"
      />

      <Container className="relative z-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
              {content.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {content.headline}
            </h2>
          </Reveal>

          <div className="flex items-center gap-3">
            <span className="mr-2 font-display text-sm font-medium tabular-nums text-white/60">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-200 hover:border-solar-yellow hover:bg-solar-yellow hover:text-forest-deep"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-200 hover:border-solar-yellow hover:bg-solar-yellow hover:text-forest-deep"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Oversized Editorial Quotation Theater */}
        <div className="mt-12 min-h-[280px] border-t border-white/12 pt-10 lg:mt-16 lg:pt-14">
          <AnimatePresence initial={false}>
            <motion.figure
              key={activeItem.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="motion-testimonial grid gap-10 lg:grid-cols-12 lg:items-end"
            >
              <blockquote className="font-display text-[clamp(1.6rem,3.1vw,2.75rem)] font-medium leading-[1.22] tracking-[-0.02em] text-white lg:col-span-9">
                &ldquo;{activeItem.quote}&rdquo;
              </blockquote>

              <figcaption className="flex flex-col justify-between gap-4 border-t border-white/12 pt-6 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <p className="font-display text-2xl font-semibold text-solar-yellow">
                    {activeItem.savingsOutcome}
                  </p>
                  <p className="mt-1 text-xs text-solar-lime">
                    {activeItem.systemMeta}
                  </p>
                </div>

                <div className="pt-2">
                  <p className="text-base font-semibold text-white">
                    {activeItem.author}
                  </p>
                  <p className="mt-0.5 text-xs text-white/65">
                    {activeItem.role} · {activeItem.location}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Interactive Client Switcher Strip */}
        <div className="mt-14 grid gap-4 border-t border-white/12 pt-8 sm:grid-cols-3">
          {content.items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "rounded-2xl p-4 text-left transition-all duration-200",
                  isSelected
                    ? "bg-white/12 text-white"
                    : "bg-transparent text-white/55 hover:bg-white/6 hover:text-white/85"
                )}
              >
                <p className="text-sm font-semibold">{item.author}</p>
                <p className="mt-0.5 text-xs opacity-80">
                  {item.location} · {item.savingsOutcome}
                </p>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
