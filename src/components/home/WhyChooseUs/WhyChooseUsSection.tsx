import { Cpu, ShieldCheck, TrendingDown, Wrench } from "lucide-react";
import type { WhyChooseIcon, WhyChooseUsContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";

interface WhyChooseUsSectionProps {
  content: WhyChooseUsContent;
}

const ICON_MAP: Record<WhyChooseIcon, typeof ShieldCheck> = {
  shield: ShieldCheck,
  cpu: Cpu,
  trending: TrendingDown,
  wrench: Wrench,
};

export function WhyChooseUsSection({ content }: WhyChooseUsSectionProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-white lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-forest/35 blur-[140px]"
      />

      <Container className="relative z-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
              tone="dark"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-white/70 sm:text-lg">
              {content.description}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {content.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-charcoal-soft/85 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-solar-lime/40 lg:p-10">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-display text-4xl font-semibold tabular-nums text-solar-yellow sm:text-5xl">
                        <AnimatedCounter
                          value={item.metric.value}
                          prefix={item.metric.prefix}
                          suffix={item.metric.suffix}
                          decimals={item.metric.decimals}
                        />
                      </p>
                      <p className="mt-1.5 text-xs font-medium tracking-wide text-solar-lime">
                        {item.metricLabel}
                      </p>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-forest/60 text-solar-yellow transition-colors duration-300 group-hover:bg-solar-yellow group-hover:text-forest-deep">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-10 border-t border-white/10 pt-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-xs font-semibold tabular-nums text-white/45">
                        {item.index}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
