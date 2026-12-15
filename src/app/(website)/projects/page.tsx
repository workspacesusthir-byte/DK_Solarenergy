import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectsSection } from "@/components/home/Projects/ProjectsSection";
import { Container } from "@/components/shared/Container/Container";
import { createPageMetadata } from "@/lib/metadata";
import type { ProjectsContent } from "@/types/content";

const ODISHA_CONCEPTS_CONTENT: ProjectsContent = {
  eyebrow: "Odisha Solar Concepts",
  headline: "Built around real roof types.",
  description:
    "Browse illustrative residential, commercial, and industrial solar concepts tailored to Odisha rooftops. These are design examples — not completed customer installations.",
  items: [
    {
      id: "bhubaneswar-home-3kw",
      title: "3 kW PM Surya Ghar Home Concept",
      category: "Residential",
      location: "Bhubaneswar · TPCODL",
      capacity: "3 kW On-Grid",
      annualOutput: "~4,300 – 4,600 units/yr",
      summary:
        "An independent Odisha family residence paired with a 3 kW ALMM-approved rooftop array sized for the maximum ₹78,000 Central DBT subsidy cap and bi-directional net metering.",
      scope: [
        "Elevated galvanized RCC mounting structure preserving usable terrace shade",
        "ALMM-listed Mono-PERC / TOPCon modules aligned with PM Surya Ghar rules",
        "TPCODL net-metering coordination and AC/DC surge protection earthing",
      ],
      image: {
        src: "/images/home/odisha-pm-surya-ghar.jpg",
        alt: "Illustrative Odisha family home equipped with a 3 kW rooftop solar system",
      },
    },
    {
      id: "cuttack-commercial-25kw",
      title: "25 kW Commercial Terrace Array",
      category: "Commercial",
      location: "Cuttack · Commercial Hub",
      capacity: "25 kW Grid-Tied",
      annualOutput: "~36,000+ units/yr",
      summary:
        "A daytime-focused commercial rooftop layout for clinics, showrooms, or institutional offices aiming to offset peak commercial electricity tariffs under OERC net metering.",
      scope: [
        "Load-matched string inverter architecture for predictable daytime yield",
        "Walkway clearance channels for effortless seasonal cleaning & inspection",
        "Clean cable tray routing with remote mobile generation monitoring",
      ],
      image: {
        src: "/images/home/odisha-commercial-solar.jpg",
        alt: "Illustrative commercial rooftop solar installation in Odisha",
      },
    },
    {
      id: "rourkela-industrial-120kw",
      title: "120 kW Industrial Shed Solar Concept",
      category: "Industrial",
      location: "Rourkela / Jharsuguda · TPWODL",
      capacity: "120 kW Industrial",
      annualOutput: "~1.75L+ units/yr",
      summary:
        "A large-span metal-shed rooftop solar concept designed for cold storages, mills, and factories seeking long-term daytime power stability.",
      scope: [
        "Non-penetrating standing-seam rail mounts engineered for Odisha wind zones",
        "High-temperature-tolerant modules optimized for summer peak output",
        "Synchronization planning with existing LT/HT switchgear and DISCOM norms",
      ],
      image: {
        src: "/images/home/odisha-industrial-solar.jpg",
        alt: "Illustrative large industrial warehouse solar array in Odisha",
      },
    },
    {
      id: "puri-coastal-villa-5kw",
      title: "5 kW Coastal Wind-Braced Residence",
      category: "Residential",
      location: "Puri / Khordha Coastal Belt",
      capacity: "5 kW Hybrid / On-Grid",
      annualOutput: "~7,200+ units/yr",
      summary:
        "A larger multi-AC residence near coastal Odisha planned with marine-grade hot-dip galvanized framing and optional hybrid backup readiness.",
      scope: [
        "Corrosion-resistant coastal fasteners and reinforced anchor bolting",
        "Sized for higher household AC loads with surplus daytime export",
        "Clean architectural panel alignment preserving rooftop aesthetics",
      ],
      image: {
        src: "/images/home/odisha-rooftop-after.jpg",
        alt: "Illustrative coastal Odisha villa with neat rooftop solar panels",
      },
    },
  ],
};

export async function generateMetadata() {
  return createPageMetadata({
    title: "Solar Project Concepts for Odisha | DK Solar & Energy",
    description:
      "Browse illustrative residential, commercial, and industrial solar concepts for Odisha rooftops. These are design examples, not completed customer installations.",
    path: "/projects",
    image: "/images/home/odisha-pm-surya-ghar.jpg",
    imageAlt: "Illustrative Odisha home rooftop solar concept",
  });
}

export default function ProjectsPage() {
  return (
    <>
      {/* Light Section 1 — Odisha Solar Concepts Hero */}
      <section className="site-page-hero overflow-hidden bg-offwhite text-charcoal">
        <Container>
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-forest uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>Solar Concepts · Odisha</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.15rem,4.7vw,4.1rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-charcoal sm:mt-5">
                Every solar plan{" "}
                <span className="text-forest-mid">starts with a site.</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base lg:text-lg">
                Browse illustrative residential, commercial, and industrial
                rooftop solar layouts tailored for Odisha homes and buildings.
                These are visual concepts — not completed customer projects.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <Link
                  href="#projects"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-forest-mid active:scale-[0.98] sm:w-auto"
                >
                  <span>Explore the concepts</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/contact#quote"
                  className="group inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid sm:justify-start"
                >
                  <span>Discuss your property</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <p lang="or" className="odia-text mt-5 text-sm text-forest sm:mt-7">
                ଆଜିର ସୌର ଶକ୍ତି, ଆସନ୍ତାକାଲିର ସଞ୍ଚୟ।
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-12 sm:gap-3.5 lg:col-span-7">
              {ODISHA_CONCEPTS_CONTENT.items.slice(0, 3).map((project, index) => (
                <ImageReveal
                  key={project.id}
                  className={`relative ${
                    index === 0
                      ? "col-span-2 aspect-[16/10] sm:col-span-7 sm:row-span-2 sm:aspect-auto sm:min-h-[29rem]"
                      : "aspect-[4/3] sm:col-span-5"
                  } overflow-hidden rounded-[1.25rem] border border-charcoal/10 bg-forest sm:rounded-[1.5rem]`}
                >
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    priority={index === 0}
                    sizes={
                      index === 0
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 34vw"
                        : "(max-width: 640px) 50vw, (max-width: 1024px) 42vw, 24vw"
                    }
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent"
                  />
                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-2 text-[11px] font-semibold text-white sm:right-4 sm:bottom-4 sm:left-4 sm:text-xs">
                    <span>{project.category} concept</span>
                    {project.capacity ? (
                      <span className="font-display text-solar-yellow">
                        {project.capacity}
                      </span>
                    ) : null}
                  </div>
                </ImageReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Dark Section 2 — Interactive Odisha Concepts Gallery */}
      <ProjectsSection
        content={ODISHA_CONCEPTS_CONTENT}
        quoteHref="/contact#quote"
      />

      {/* Light Section 3 — Consultation CTA bridging cleanly into dark Charcoal Footer */}
      <section className="bg-offwhite py-16 sm:py-22">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-forest-deep p-6 text-white sm:gap-8 sm:rounded-[2rem] sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <Reveal className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>Your Site Is Unique</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Let’s plan what fits your actual roof &amp; electricity bill.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Shade profile, sanctioned load, roof orientation, and Odisha
                DISCOM rules all shape the right kW capacity.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="w-full sm:w-auto">
              <Link
                href="/contact#quote"
                className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-7 py-3.5 text-sm font-semibold text-forest-deep transition-all hover:bg-solar-yellow-hover active:scale-[0.98] sm:w-auto"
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
