import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { HomePageContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";

type SchemeContent = HomePageContent["scheme"];

interface SchemeSectionProps {
  content: SchemeContent;
}

export function SchemeSection({ content }: SchemeSectionProps) {
  return (
    <section
      id="pm-surya-ghar"
      className="relative isolate overflow-hidden bg-forest py-12 text-white sm:py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-solar-yellow/12 blur-[110px] sm:h-[32rem] sm:w-[32rem] sm:blur-[130px]"
        data-home-gsap-parallax
      />
      <Container className="relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6" data-home-gsap-reveal>
            <p className="text-xs font-bold tracking-[0.2em] text-solar-lime uppercase">
              {content.eyebrow}
            </p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:mt-5 sm:text-5xl lg:text-6xl">
              {content.headline}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-lg">
              {content.description}
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={content.ctaHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep shadow-lg shadow-solar-yellow/15 transition-all active:scale-[0.98] hover:-translate-y-0.5 hover:bg-solar-yellow-hover hover:shadow-solar-yellow/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow sm:px-7 sm:py-4"
              >
                <span>{content.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 sm:pt-0">
                <a
                  href={content.sourceHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center text-sm text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-solar-lime sm:min-h-0"
                >
                  {content.sourceLabel}
                </a>
                <Link
                  href="/government-schemes"
                  className="inline-flex min-h-10 items-center text-sm text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-solar-lime sm:min-h-0"
                >
                  Odisha scheme guide
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6" data-home-gsap-reveal>
            <div className="scheme-feature relative min-h-[21rem] overflow-hidden rounded-[1.5rem] border border-white/15 bg-forest sm:min-h-[26rem] sm:rounded-[2rem]">
              <Image
                src="/images/home/roof-solar-srinagar.jpg"
                alt="Illustrative solar panels on a residential rooftop in Srinagar, India"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="scheme-feature-image object-cover"
                data-home-gsap-image-reveal
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071711]/95 via-[#071711]/25 to-[#071711]/10" />
              <div className="scheme-sun-orbit absolute top-4 right-4 h-16 w-16 rounded-full border border-solar-yellow/35 sm:top-10 sm:right-10 sm:h-24 sm:w-24">
                <span className="absolute inset-3 rounded-full bg-solar-yellow shadow-[0_0_2.5rem_0.6rem_rgba(244,196,48,0.3)] sm:inset-4 sm:shadow-[0_0_3rem_0.8rem_rgba(244,196,48,0.28)]" />
              </div>
              <div className="absolute top-4 left-4 max-w-[66%] rounded-full border border-white/20 bg-charcoal/45 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md sm:top-5 sm:left-5 sm:max-w-none sm:px-4 sm:py-2 sm:tracking-[0.18em]">
                Government of India initiative
              </div>
              <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/20 bg-forest-deep/75 p-4 backdrop-blur-xl sm:right-7 sm:bottom-7 sm:left-7 sm:p-7">
                <p lang="or" className="odia-text text-xs text-solar-yellow sm:text-sm">
                  ଯୋଗ୍ୟ ଘର ପାଇଁ ଛାତ ସୌର ଶକ୍ତି
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold leading-snug text-white sm:mt-2 sm:text-3xl">
                  Understand the scheme before you apply.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:mt-3 sm:text-sm">
                  Eligibility and subsidy assistance follow current official
                  scheme rules.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          data-home-gsap-reveal
          className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-8 md:grid-cols-3 lg:mt-12"
        >
          {content.points.map((point, index) => (
            <div key={point} className="bg-forest p-5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-semibold tabular-nums text-solar-yellow">
                  0{index + 1}
                </span>
                <Check
                  className="h-4 w-4 text-solar-lime"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-base">
                {point}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-white/50 sm:mt-6">
          Verify current scheme information directly with the Government of
          India portal before applying. DK Solar is an independent service
          provider and is not a government agency.
        </p>
      </Container>
    </section>
  );
}
