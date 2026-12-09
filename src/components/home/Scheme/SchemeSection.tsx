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
      className="relative isolate overflow-hidden bg-[#10271E] py-24 text-white lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8rem] h-[32rem] w-[32rem] rounded-full bg-solar-yellow/12 blur-[130px]"
      />
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6" data-home-gsap-reveal>
            <p className="text-xs font-bold tracking-[0.2em] text-solar-lime uppercase">
              {content.eyebrow}
            </p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              {content.headline}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {content.description}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={content.ctaHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-solar-yellow px-7 py-4 text-sm font-semibold text-forest-deep shadow-lg shadow-solar-yellow/15 transition-all hover:-translate-y-0.5 hover:bg-solar-yellow-hover hover:shadow-solar-yellow/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow"
              >
                <span>{content.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={content.sourceHref}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/65 underline decoration-white/25 underline-offset-4 transition-colors hover:text-solar-lime"
              >
                {content.sourceLabel}
              </a>
              <Link
                href="/government-schemes"
                className="text-sm text-white/65 underline decoration-white/25 underline-offset-4 transition-colors hover:text-solar-lime"
              >
                Odisha scheme guide
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6" data-home-gsap-reveal>
            <div className="scheme-feature relative min-h-[26rem] overflow-hidden rounded-[2rem] border border-white/15 bg-forest">
              <Image
                src="/images/home/roof-solar-srinagar.jpg"
                alt="Illustrative solar panels on a residential rooftop in Srinagar, India"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="scheme-feature-image object-cover"
                data-home-gsap-image-reveal
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071711]/95 via-[#071711]/20 to-[#071711]/5" />
              <div className="scheme-sun-orbit absolute top-10 right-10 h-24 w-24 rounded-full border border-solar-yellow/35">
                <span className="absolute inset-4 rounded-full bg-solar-yellow shadow-[0_0_3rem_0.8rem_rgba(244,196,48,0.28)]" />
              </div>
              <div className="absolute top-5 left-5 rounded-full border border-white/20 bg-charcoal/35 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-md">
                Government of India initiative
              </div>
              <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/20 bg-forest-deep/65 p-5 backdrop-blur-xl sm:right-7 sm:bottom-7 sm:left-7 sm:p-7">
                <p lang="or" className="odia-text text-sm text-solar-yellow">
                  ଯୋଗ୍ୟ ଘର ପାଇଁ ଛାତ ସୌର ଶକ୍ତି
                </p>
                <p className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Understand the scheme before you apply.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Eligibility and subsidy assistance follow current official
                  scheme rules.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          data-home-gsap-reveal
          className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3 lg:mt-16"
        >
          {content.points.map((point, index) => (
            <div key={point} className="bg-[#10271E] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-semibold tabular-nums text-solar-yellow">
                  0{index + 1}
                </span>
                <Check
                  className="h-4 w-4 text-solar-lime"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
                {point}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-white/45">
          Verify current scheme information directly with the Government of
          India portal before applying. DK Solar is an independent service
          provider and is not a government agency.
        </p>
      </Container>
    </section>
  );
}
