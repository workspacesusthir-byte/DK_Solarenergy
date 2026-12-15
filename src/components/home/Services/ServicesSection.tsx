import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ServicesContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";

interface ServicesSectionProps {
  content: ServicesContent;
  quoteHref?: string;
}

export function ServicesSection({
  content,
  quoteHref = "/contact#quote",
}: ServicesSectionProps) {
  const [residential, commercial, industrial, maintenance] = content.items;

  return (
    <section id="services" className="site-content-section scroll-mt-24 bg-white">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
              description={content.description}
            />
          </Reveal>

          <Reveal delay={0.1} className="w-full sm:w-auto">
            <Link
              href={quoteHref}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border border-charcoal/15 px-6 py-3 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] hover:border-forest hover:bg-forest hover:text-white sm:w-auto"
            >
              <span>Discuss your site</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        {/* Asymmetrical 12-Column Editorial Bento Grid */}
        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-12">
          {/* 01 Residential: Large Full-Bleed Immersive Photographic Feature */}
          {residential ? (
            <Reveal className="lg:col-span-7">
              <article
                id={residential.id}
                className="group relative flex min-h-[380px] scroll-mt-24 flex-col justify-end overflow-hidden rounded-2xl bg-forest-deep p-5 text-white transition-transform duration-300 hover:-translate-y-1 sm:min-h-[480px] sm:rounded-3xl sm:p-10 lg:min-h-[540px]"
              >
                <Image
                  src={residential.image.src}
                  alt={residential.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/60 to-transparent"
                />

                <div className="relative z-10 max-w-xl">
                  <span className="font-display text-xs font-semibold tabular-nums tracking-[0.18em] text-solar-yellow">
                    {residential.index} · RESIDENTIAL
                  </span>
                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-white sm:mt-3 sm:text-4xl">
                    {residential.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/85 sm:mt-3 sm:text-base">
                    {residential.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 sm:mt-6 sm:gap-4 sm:pt-5">
                    <span className="text-xs text-solar-lime">
                      {residential.highlights[0]} · {residential.highlights[1]}
                    </span>
                    <Link
                      href={`/contact?service=${encodeURIComponent(residential.serviceType)}#quote`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white sm:min-h-0"
                    >
                      <span>Plan home solar</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* 02 Commercial: Deep Forest Green Architectural Panel */}
          {commercial ? (
            <Reveal delay={0.1} className="lg:col-span-5">
              <article
                id={commercial.id}
                className="group flex h-full scroll-mt-24 flex-col justify-between overflow-hidden rounded-2xl bg-forest p-5 text-white transition-transform duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-8"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-forest-deep sm:rounded-2xl">
                    <Image
                      src={commercial.image.src}
                      alt={commercial.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <p className="mt-5 font-display text-xs font-semibold tabular-nums tracking-[0.18em] text-solar-lime sm:mt-6">
                    {commercial.index} · COMMERCIAL
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {commercial.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:mt-3">
                    {commercial.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/12 pt-4 sm:mt-7 sm:pt-5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(commercial.serviceType)}#quote`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white sm:min-h-0"
                  >
                    <span>Discuss a commercial site</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* 03 Industrial: Warm Off-White Editorial Card */}
          {industrial ? (
            <Reveal delay={0.08} className="lg:col-span-5">
              <article
                id={industrial.id}
                className="group flex h-full scroll-mt-24 flex-col justify-between overflow-hidden rounded-2xl bg-offwhite p-5 text-charcoal transition-transform duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xs font-semibold tabular-nums tracking-[0.18em] text-forest">
                      {industrial.index} · UTILITY &amp; INDUSTRIAL
                    </span>
                    <Link
                      href={`/contact?service=${encodeURIComponent(industrial.serviceType)}#quote`}
                      aria-label={`Discuss ${industrial.title}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-forest transition-all duration-200 group-hover:bg-forest group-hover:text-solar-yellow"
                    >
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <h3 className="mt-3.5 font-display text-2xl font-semibold text-charcoal sm:mt-4 sm:text-3xl">
                    {industrial.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3">
                    {industrial.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {industrial.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-charcoal/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl sm:mt-7 sm:rounded-2xl">
                  <Image
                    src={industrial.image.src}
                    alt={industrial.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* 04 Maintenance & Support: Obsidian Charcoal Wide Split Showcase */}
          {maintenance ? (
            <Reveal delay={0.14} className="lg:col-span-7">
              <article
                id={maintenance.id}
                className="group grid h-full scroll-mt-24 overflow-hidden rounded-2xl bg-charcoal text-white transition-transform duration-300 hover:-translate-y-1 sm:grid-cols-12 sm:rounded-3xl"
              >
                <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-10">
                  <div>
                    <span className="font-display text-xs font-semibold tabular-nums tracking-[0.18em] text-solar-yellow">
                      {maintenance.index} · LIFETIME CARE
                    </span>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-white sm:mt-3 sm:text-3xl">
                      {maintenance.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:mt-3 sm:text-base">
                      {maintenance.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 sm:mt-6">
                      {maintenance.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-white/85"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-solar-lime"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4 sm:mt-8 sm:pt-5">
                    <Link
                      href={`/contact?service=${encodeURIComponent(maintenance.serviceType)}#quote`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white sm:min-h-0"
                    >
                      <span>Ask about system care</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <div className="relative min-h-[220px] overflow-hidden sm:col-span-5 sm:min-h-full">
                  <Image
                    src={maintenance.image.src}
                    alt={maintenance.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 28vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </article>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
