import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectsSection } from "@/components/home/Projects/ProjectsSection";
import { Container } from "@/components/shared/Container/Container";
import { homeContent } from "@/data/home";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return createPageMetadata({
  title: "Solar Project Concepts for Odisha | DK Solar & Energy",
  description:
    "Browse illustrative residential, commercial, and industrial solar concepts. These are design examples, not completed DK Solar customer installations.",
  path: "/projects",
  image: homeContent.projects.items[0].image.src,
  imageAlt: homeContent.projects.items[0].image.alt,
  });
}

export default function ProjectsPage() {
  const { projects } = homeContent;

  return (
    <>
      <section className="site-page-hero overflow-hidden bg-offwhite">
        <Container>
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-forest uppercase sm:text-xs">
                Solar concepts · Odisha
              </p>
              <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tight text-charcoal sm:mt-5 sm:text-5xl lg:text-6xl">
                Every solar plan{" "}
                <span className="text-forest-mid">starts with a site.</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-lg">
                Browse residential, commercial, and industrial concepts. These
                are visual examples—not completed DK Solar installations.
              </p>
              <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <Link
                  href="#projects"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid active:scale-[0.98] sm:w-auto"
                >
                  <span>Explore the concepts</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/contact#quote"
                  className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid sm:justify-start"
                >
                  <span>Discuss your property</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <p lang="or" className="odia-text mt-5 text-sm text-forest sm:mt-7">
                ଆଜିର ସୌର ଶକ୍ତି, ଆସନ୍ତାକାଲିର ସଞ୍ଚୟ।
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-12 sm:gap-3 lg:col-span-7">
              {projects.items.slice(0, 3).map((project, index) => (
                <ImageReveal
                  key={project.id}
                  className={`relative ${
                    index === 0
                      ? "col-span-2 aspect-[16/10] sm:col-span-7 sm:row-span-2 sm:aspect-auto sm:min-h-[30rem]"
                      : "aspect-[4/3] sm:col-span-5"
                  } overflow-hidden rounded-2xl bg-forest`}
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
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-transparent to-transparent"
                  />
                  <p className="absolute right-3 bottom-3 left-3 text-[11px] font-semibold text-white sm:right-4 sm:bottom-4 sm:left-4 sm:text-xs">
                    {project.category} concept
                  </p>
                </ImageReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ProjectsSection content={projects} quoteHref="/contact#quote" />

      <section className="bg-white py-12 sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-offwhite p-6 sm:gap-8 sm:rounded-3xl sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <Reveal className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-forest uppercase sm:text-xs">
                Your site is unique
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-charcoal sm:mt-4 sm:text-4xl">
                Let’s talk about what may work for your property.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
                Roof conditions, energy use, and utility requirements all
                matter. Start with a conversation about your needs.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="w-full sm:w-auto">
              <Link
                href="/contact#quote"
                className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3 text-sm font-semibold text-forest-deep transition-colors hover:bg-solar-yellow-hover active:scale-[0.98] sm:w-auto"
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
