import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ServicesSection } from "@/components/home/Services/ServicesSection";
import { Container } from "@/components/shared/Container/Container";
import { homeContent } from "@/data/home";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return createPageMetadata({
  title: "Residential & Commercial Solar Services in Odisha | DK Solar",
  description:
    "Explore residential, commercial, industrial, and solar support services in Odisha, shaped around your roof, energy use, and site requirements.",
  path: "/services",
  image: homeContent.services.items[0].image.src,
  imageAlt: homeContent.services.items[0].image.alt,
  });
}

export default function ServicesPage() {
  const { services, hero } = homeContent;

  return (
    <>
      <section className="relative isolate flex min-h-[72svh] overflow-hidden bg-forest-deep pt-24 text-white sm:min-h-[78svh] lg:min-h-[82svh]">
        <Image
          src={hero.image.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-deep/95 via-forest-deep/75 to-forest-deep/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-forest-deep/20"
        />
        <Container className="relative z-10 flex flex-1 items-end pb-14 sm:pb-16 lg:pb-20">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
              {services.eyebrow} · Odisha
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-7xl">
              Rooftop solar for{" "}
              <span className="text-solar-yellow">homes and businesses.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {services.description}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="#services"
                className="group inline-flex items-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-solar-yellow-hover"
              >
                <span>Explore solar services</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact#quote"
                className="inline-flex items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
              >
                <span>Talk to our solar team</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <ServicesSection content={services} quoteHref="/contact#quote" />

      <section className="bg-forest-deep py-16 text-white sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
                A site-specific conversation
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Let’s find the right questions to start with.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                Share what kind of property you have and what you want to
                understand. We’ll help you explore the next steps.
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
