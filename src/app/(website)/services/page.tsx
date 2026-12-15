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
      <section className="relative isolate flex min-h-[70svh] overflow-hidden bg-forest-deep pt-20 text-white sm:min-h-[78svh] sm:pt-24 lg:min-h-[82svh]">
        <Image
          src={hero.image.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[64%_center] sm:object-[62%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-forest-deep/60 via-forest-deep/75 to-forest-deep/95 lg:bg-gradient-to-r lg:from-forest-deep/95 lg:via-forest-deep/75 lg:to-forest-deep/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-forest-deep/20"
        />
        <Container className="relative z-10 flex flex-1 items-end pb-10 sm:pb-16 lg:pb-20">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
              {services.eyebrow} · Odisha
            </p>
            <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:mt-5 sm:text-5xl lg:text-7xl">
              Rooftop solar for{" "}
              <span className="text-solar-yellow">homes and businesses.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
              {services.description}
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                href="#services"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep transition-all active:scale-[0.98] hover:bg-solar-yellow-hover"
              >
                <span>Explore solar services</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact#quote"
                className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white sm:justify-start"
              >
                <span>Talk to our solar team</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <ServicesSection content={services} quoteHref="/contact#quote" />

      <section className="bg-forest-deep py-12 text-white sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:gap-8 sm:rounded-3xl sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-solar-lime uppercase">
                A site-specific conversation
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:mt-4 sm:text-4xl">
                Let’s find the right questions to start with.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-4 sm:text-base">
                Share what kind of property you have and what you want to
                understand. We’ll help you explore the next steps.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="w-full sm:w-auto">
              <Link
                href="/contact#quote"
                className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3.5 text-sm font-semibold text-forest-deep transition-all active:scale-[0.98] hover:bg-solar-yellow-hover sm:w-auto"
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
