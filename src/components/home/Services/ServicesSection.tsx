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
    <section id="services" className="scroll-mt-24 bg-white py-24 lg:py-36">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
              description={content.description}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href={quoteHref}
              className="group inline-flex items-center gap-2.5 rounded-full border border-charcoal/15 px-6 py-3 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-all duration-200 hover:border-forest hover:bg-forest hover:text-white"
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
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* 01 Residential: Large Full-Bleed Immersive Photographic Feature */}
          {residential ? (
            <Reveal className="lg:col-span-7">
              <article
                id={residential.id}
                data-home-gsap-reveal
                className="group relative flex min-h-[480px] scroll-mt-28 flex-col justify-end overflow-hidden rounded-3xl bg-forest-deep p-8 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-10 lg:min-h-[540px]"
              >
                <Image
                  src={residential.image.src}
                  alt={residential.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/55 to-transparent"
                />

                <div className="relative z-10 max-w-xl">
                  <span className="font-display text-xs font-semibold tabular-nums tracking-[0.18em] text-solar-yellow">
                    {residential.index} · RESIDENTIAL
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                    {residential.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    {residential.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                    <span className="text-xs text-solar-lime">
                      {residential.highlights[0]} · {residential.highlights[1]}
                    </span>
                    <Link
                      href={`/contact?service=${encodeURIComponent(residential.serviceType)}#quote`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white"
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
                data-home-gsap-reveal
                className="group flex h-full scroll-mt-28 flex-col justify-between overflow-hidden rounded-3xl bg-forest p-7 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-8"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-forest-deep">
                    <Image
                      src={commercial.image.src}
                      alt={commercial.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <p className="mt-6 font-display text-xs font-semibold tabular-nums tracking-[0.18em] text-solar-lime">
                    {commercial.index} · COMMERCIAL
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {commercial.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {commercial.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-white/12 pt-5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(commercial.serviceType)}#quote`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white"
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
                data-home-gsap-reveal
                className="group flex h-full scroll-mt-28 flex-col justify-between overflow-hidden rounded-3xl bg-offwhite p-7 text-charcoal transition-transform duration-300 hover:-translate-y-1 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-semibold tabular-nums tracking-[0.18em] text-forest">
                      {industrial.index} · UTILITY &amp; INDUSTRIAL
                    </span>
                    <Link
                      href={`/contact?service=${encodeURIComponent(industrial.serviceType)}#quote`}
                      aria-label={`Discuss ${industrial.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest transition-all duration-200 group-hover:bg-forest group-hover:text-solar-yellow"
                    >
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
                    {industrial.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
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

                <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={industrial.image.src}
                    alt={industrial.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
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
                data-home-gsap-reveal
                className="group grid h-full scroll-mt-28 overflow-hidden rounded-3xl bg-charcoal text-white transition-transform duration-300 hover:-translate-y-1 sm:grid-cols-12"
              >
                <div className="flex flex-col justify-between p-8 sm:col-span-7 sm:p-10">
                  <div>
                    <span className="font-display text-xs font-semibold tabular-nums tracking-[0.18em] text-solar-yellow">
                      {maintenance.index} · LIFETIME CARE
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {maintenance.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                      {maintenance.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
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

                  <div className="mt-8 border-t border-white/10 pt-5">
                    <Link
                      href={`/contact?service=${encodeURIComponent(maintenance.serviceType)}#quote`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white"
                    >
                      <span>Ask about system care</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <div className="relative min-h-[260px] overflow-hidden sm:col-span-5 sm:min-h-full">
                  <Image
                    src={maintenance.image.src}
                    alt={maintenance.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 28vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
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
