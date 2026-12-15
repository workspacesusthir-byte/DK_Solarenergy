import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ServicesFoldingShowcase } from "@/components/services/ServicesFoldingShowcase";
import { Container } from "@/components/shared/Container/Container";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Residential & Commercial Solar Services in Odisha | DK Solar",
    description:
      "Explore residential PM Surya Ghar, commercial, industrial, and solar maintenance services in Odisha, engineered around your roof, energy use, and DISCOM requirements.",
    path: "/services",
    image: "/images/home/odisha-pm-surya-ghar.jpg",
    imageAlt: "Modern Odisha home equipped with rooftop solar panels",
  });
}

const DISCOM_STRIP = [
  { code: "TPCODL", region: "Central Odisha" },
  { code: "TPNODL", region: "North Odisha" },
  { code: "TPSODL", region: "South Odisha" },
  { code: "TPWODL", region: "West Odisha" },
];

export default function ServicesPage() {
  return (
    <>
      {/* Dark Odisha Solar Hero — Fits cleanly within the first viewport */}
      <section className="relative isolate flex min-h-[76svh] overflow-hidden bg-forest-deep pt-20 text-white sm:min-h-[82svh] sm:pt-24 lg:min-h-[84svh]">
        <Image
          src="/images/home/odisha-consultation-solar.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-forest-deep/65 via-forest-deep/72 to-forest-deep/94 lg:bg-gradient-to-r lg:from-forest-deep/94 lg:via-forest-deep/75 lg:to-forest-deep/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-transparent to-forest-deep/30"
        />

        <Container className="relative z-10 flex flex-1 flex-col justify-end pb-10 sm:pb-14 lg:pb-18">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>Residential · Commercial · Industrial · Odisha</span>
              </div>

              <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4.9vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
                Rooftop solar engineered for{" "}
                <span className="text-solar-yellow">Odisha rooftops.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/82 sm:mt-5 sm:text-base lg:text-lg">
                From PM Surya Ghar subsidized home systems to commercial
                campuses and industrial sheds — planned around your electricity
                bill, wind load, and DISCOM net metering.
              </p>

              <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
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
                  href="/government-schemes"
                  className="group inline-flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-solar-yellow sm:justify-start"
                >
                  <span>PM Surya Ghar subsidy guide</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="hidden border-l border-white/15 pl-6 lg:col-span-4 lg:block"
            >
              <p className="text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase">
                Odisha Coverage
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
                {DISCOM_STRIP.map((discom) => (
                  <div key={discom.code}>
                    <dt className="font-display text-base font-semibold text-white">
                      {discom.code}
                    </dt>
                    <dd className="text-xs text-white/65">{discom.region}</dd>
                  </div>
                ))}
              </dl>
              <p lang="or" className="odia-text mt-5 text-xs text-solar-yellow/90">
                ଓଡ଼ିଶାର ପ୍ରତି ଛାତ ପାଇଁ ସୌର ଶକ୍ତି
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Light Section — GSAP Folding Scroll Services Showcase */}
      <ServicesFoldingShowcase />

      {/* Dark Section — Cohesive Site-Specific Consultation CTA */}
      <section className="bg-forest-deep py-16 text-white sm:py-22 lg:py-24">
        <Container>
          <div className="grid items-center gap-8 rounded-[1.5rem] border border-white/12 bg-white/[0.04] p-6 sm:rounded-[2rem] sm:p-10 lg:grid-cols-12 lg:p-12">
            <Reveal className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>Site-Specific Solar Planning</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
                Not sure which capacity fits your roof or bill?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:mt-4 sm:text-base">
                Share your property type, approximate monthly electricity bill,
                and Odisha district. We’ll help you compare kW sizing, subsidy
                rules, and practical installation steps with zero pressure.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/contact#quote"
                className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-7 py-3.5 text-sm font-semibold text-forest-deep transition-all active:scale-[0.98] hover:bg-solar-yellow-hover sm:w-auto"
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
