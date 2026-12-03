import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AboutContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";

interface AboutSectionProps {
  content: AboutContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section id="about" className="bg-offwhite py-24 lg:py-36">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Split-Screen Editorial Visual with Overlapping Statement Panel */}
          <div className="lg:col-span-6">
            <div className="relative">
              <ImageReveal className="relative aspect-[4/4.6] w-full rounded-3xl bg-forest/10">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </ImageReveal>

              <Reveal
                delay={0.2}
                className="relative z-10 -mt-16 ml-4 max-w-sm rounded-2xl bg-forest p-7 text-white shadow-2xl shadow-forest/20 sm:ml-auto sm:mr-6 lg:-mr-10 lg:-mt-24 lg:p-8"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-solar-lime uppercase">
                  {content.overlayStat.label}
                </p>
                <p className="mt-2 font-display text-4xl font-semibold text-solar-yellow sm:text-5xl">
                  {content.overlayStat.value}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {content.overlayStat.detail}
                </p>
              </Reveal>
            </div>
          </div>

          {/* Editorial Narrative + Large Numerical Statistics */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6 lg:pt-6">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                {content.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
                {content.headline}
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="mt-7 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            {/* Oversized Animated Numerical Statistics */}
            <Reveal delay={0.2}>
              <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-charcoal/12 py-8">
                {content.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dd className="font-display text-3xl font-semibold tabular-nums text-forest sm:text-4xl lg:text-[2.75rem]">
                      <AnimatedCounter
                        value={metric.value}
                        suffix={metric.suffix}
                      />
                    </dd>
                    <dt className="mt-1.5 text-xs font-medium text-muted sm:text-sm">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Editorial Strengths */}
            <Reveal delay={0.28} className="mt-8 grid gap-6 sm:grid-cols-2">
              {content.strengths.map((strength) => (
                <div key={strength.title}>
                  <h3 className="font-display text-base font-semibold text-charcoal">
                    {strength.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {strength.description}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.34} className="mt-10">
              <Link
                href="#quote"
                className="group inline-flex items-center gap-2.5 font-display text-sm font-semibold text-forest transition-colors hover:text-forest-mid"
              >
                <span>Schedule an Engineering Consultation</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest text-solar-yellow transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
