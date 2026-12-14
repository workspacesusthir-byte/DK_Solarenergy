import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/shared/Container/Container";
import { homeContent } from "@/data/home";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return createPageMetadata({
  title: "Solar Company in Odisha | About DK Solar & Energy",
  description:
    "Meet DK Solar & Energy, helping Odisha households and businesses understand rooftop solar options, site needs, and installation steps.",
  path: "/about",
  image: homeContent.about.image.src,
  imageAlt: homeContent.about.image.alt,
  });
}

export default function AboutPage() {
  const { about, hero } = homeContent;

  return (
    <>
      <section className="site-page-hero relative isolate overflow-hidden bg-offwhite text-charcoal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-36 h-[34rem] w-[34rem] rounded-full bg-solar-yellow/10 blur-[120px]"
        />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative z-10 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                {about.eyebrow}
              </p>
              <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
                A clearer path to{" "}
                <span className="text-forest-mid">rooftop solar.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {about.paragraphs[0]}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact#quote"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-solar-yellow-hover"
                >
                  <span>Talk to our team</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="#our-approach"
                  className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/70 transition-colors hover:text-forest"
                >
                  <span>Discover our approach</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <p lang="or" className="odia-text mt-6 text-sm text-forest">
                ଆପଣଙ୍କ ଛାତ, ଆପଣଙ୍କ ଶକ୍ତି।
              </p>
            </Reveal>

            <ImageReveal className="relative aspect-[4/3.5] overflow-hidden rounded-3xl border border-white/15 bg-forest lg:col-span-6">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-forest-deep/10"
              />
              <p className="absolute right-5 bottom-5 left-5 text-xs font-semibold tracking-[0.16em] text-white uppercase">
                Local guidance for Odisha homes and businesses
              </p>
            </ImageReveal>
          </div>
        </Container>
      </section>

      <section id="our-approach" className="site-content-section scroll-mt-24 bg-offwhite">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ImageReveal className="relative aspect-[4/4.2] overflow-hidden rounded-3xl bg-forest/10 lg:col-span-5">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute right-4 bottom-4 rounded-full border border-white/20 bg-forest/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                Illustrative solar concept
              </div>
            </ImageReveal>

            <div className="lg:col-span-7 lg:pl-4">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                  A more considered solar journey
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-[1.08] tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
                  {about.headline}
                </h2>
                <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted">
                  {about.paragraphs.slice(1).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <div className="mt-9 grid gap-6 sm:grid-cols-2">
                {about.strengths.map((strength, index) => (
                  <Reveal key={strength.title} delay={index * 0.1}>
                    <div className="h-full rounded-2xl border border-charcoal/10 bg-white p-5 sm:p-6">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest/8 text-forest">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                        {strength.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {strength.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="site-content-section bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                Our purpose · Our direction
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-charcoal sm:text-4xl">
                Practical solar guidance, focused on Odisha.
              </h2>
              <p lang="or" className="odia-text mt-5 text-sm text-forest">
                ଆସନ୍ତୁ, ସୌର ଶକ୍ତି ଆପଣାନ୍ତୁ।
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <Reveal>
                <article className="h-full rounded-3xl bg-offwhite p-7 sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.16em] text-forest uppercase">
                    Our mission
                  </p>
                  <p className="mt-5 font-display text-xl font-semibold leading-snug text-charcoal">
                    {about.mission}
                  </p>
                </article>
              </Reveal>
              <Reveal delay={0.1}>
                <article className="h-full rounded-3xl bg-forest p-7 text-white sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.16em] text-solar-lime uppercase">
                    Our vision
                  </p>
                  <p className="mt-5 font-display text-xl font-semibold leading-snug text-white">
                    {about.vision}
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-forest-deep py-16 text-white sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
                Start with a conversation
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Let’s explore what solar could look like for your property.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                Share your property details and energy needs. We’ll help you
                understand the next steps.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <Link
                href="/contact#quote"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-solar-yellow-hover"
              >
                <span>Request a consultation</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
