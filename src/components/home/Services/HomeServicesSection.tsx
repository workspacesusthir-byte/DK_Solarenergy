import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ServicesContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";

interface ServicesSectionProps {
  content: ServicesContent;
  quoteHref?: string;
}

export function HomeServicesSection({
  content,
  quoteHref = "/contact#quote",
}: ServicesSectionProps) {
  const [residential, commercial, industrial, maintenance] = content.items;

  return (
    <section id="services" className="scroll-mt-24 bg-offwhite py-24 lg:py-36">
      <Container>
        <div className="grid gap-8 border-b border-charcoal/15 pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div data-home-gsap-reveal>
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
              description={content.description}
            />
          </div>
          <Link
            href={quoteHref}
            className="group inline-flex w-fit items-center gap-2 border-b border-forest/40 pb-2 text-sm font-semibold text-forest transition-colors hover:border-forest hover:text-forest-mid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            <span>Discuss your site</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Illustrative stock photographs only — no DK Solar customer
          installations are shown.
        </p>

        <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-20">
          {residential ? (
            <article
              id={residential.id}
              className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div
                data-home-gsap-image-reveal
                className="home-service-image group relative aspect-[4/3] overflow-hidden bg-forest-deep lg:col-span-7"
              >
                <Image
                  src={residential.image.src}
                  alt={residential.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-transparent"
                />
                <p className="absolute bottom-5 left-5 text-[10px] font-semibold tracking-[0.16em] text-white uppercase sm:bottom-7 sm:left-7">
                  {residential.index} / Residential roof · illustrative
                </p>
              </div>

              <div
                data-home-gsap-reveal
                className="flex flex-col justify-center lg:col-span-5 lg:py-8"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                  Home energy · Odisha
                </p>
                <h3 className="mt-4 font-display text-3xl font-medium leading-[1.04] tracking-[-0.045em] text-charcoal sm:text-4xl lg:text-5xl">
                  {residential.title}
                </h3>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
                  {residential.description}
                </p>
                <ul className="mt-6 space-y-3 border-t border-charcoal/15 pt-5">
                  {residential.highlights.slice(0, 2).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-charcoal/80"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-solar-yellow" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(residential.serviceType)}#quote`}
                  className="group mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid"
                >
                  <span>Plan home solar</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ) : null}

          {commercial ? (
            <article
              id={commercial.id}
              className="grid overflow-hidden bg-forest-deep text-white sm:grid-cols-12"
            >
              <div
                data-home-gsap-image-reveal
                className="home-service-image group relative min-h-[17rem] overflow-hidden bg-forest sm:col-span-5 sm:min-h-[25rem]"
              >
                <Image
                  src={commercial.image.src}
                  alt={commercial.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent"
                />
                <p className="absolute bottom-5 left-5 text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
                  {commercial.index} / Urban solar context · illustrative
                </p>
              </div>

              <div
                data-home-gsap-reveal
                className="flex flex-col justify-between gap-8 px-6 py-8 sm:col-span-7 sm:px-10 sm:py-10 lg:px-14"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
                    Business energy · Odisha
                  </p>
                  <h3 className="mt-4 max-w-xl font-display text-3xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                    {commercial.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">
                    {commercial.description}
                  </p>
                </div>

                <div className="flex flex-col gap-6 border-t border-white/20 pt-5 sm:flex-row sm:items-end sm:justify-between">
                  <ul className="space-y-2.5">
                    {commercial.highlights.slice(0, 2).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/80"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/contact?service=${encodeURIComponent(commercial.serviceType)}#quote`}
                    className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white"
                  >
                    <span>Discuss a commercial site</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ) : null}

          {industrial ? (
            <article
              id={industrial.id}
              className="grid border-y border-charcoal/15 bg-charcoal text-white lg:grid-cols-12"
            >
              <div
                data-home-gsap-image-reveal
                className="home-service-image group relative min-h-[18rem] overflow-hidden bg-forest-deep lg:col-span-8 lg:min-h-[32rem]"
              >
                <Image
                  src={industrial.image.src}
                  alt={industrial.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-charcoal/35 via-transparent to-transparent"
                />
                <p className="absolute bottom-5 left-5 text-[10px] font-semibold tracking-[0.16em] text-white uppercase sm:bottom-7 sm:left-7">
                  {industrial.index} / Industrial solar · illustrative
                </p>
              </div>

              <div
                data-home-gsap-reveal
                className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:col-span-4 lg:px-8"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-solar-yellow uppercase">
                  Larger energy needs
                </p>
                <h3 className="mt-4 font-display text-3xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-4xl">
                  {industrial.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                  {industrial.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {industrial.highlights.slice(0, 2).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/80"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-solar-lime"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(industrial.serviceType)}#quote`}
                  className="group mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-solar-yellow transition-colors hover:text-white"
                >
                  <span>Discuss an industrial site</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ) : null}

          {maintenance ? (
            <article
              id={maintenance.id}
              className="grid items-center gap-8 border-b border-charcoal/15 pb-12 lg:grid-cols-12 lg:gap-12"
            >
              <div
                data-home-gsap-reveal
                className="flex flex-col justify-center lg:col-span-6"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                  {maintenance.index} / Ongoing care
                </p>
                <h3 className="mt-4 max-w-xl font-display text-3xl font-medium leading-[1.04] tracking-[-0.045em] text-charcoal sm:text-4xl lg:text-5xl">
                  {maintenance.title}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                  {maintenance.description}
                </p>
                <ul className="mt-6 grid gap-3 border-t border-charcoal/15 pt-5 sm:grid-cols-2">
                  {maintenance.highlights.slice(0, 2).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal/80"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(maintenance.serviceType)}#quote`}
                  className="group mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid"
                >
                  <span>Ask about system care</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div
                data-home-gsap-image-reveal
                className="home-service-image group relative aspect-[4/3] overflow-hidden bg-forest-deep lg:col-span-6"
              >
                <Image
                  src={maintenance.image.src}
                  alt={maintenance.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <p className="absolute bottom-5 left-5 border-l border-solar-yellow bg-charcoal/70 px-3 py-2 text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
                  System care · illustrative
                </p>
              </div>
            </article>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
