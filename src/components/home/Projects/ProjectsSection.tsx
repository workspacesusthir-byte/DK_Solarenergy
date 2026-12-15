"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, MapPin, X } from "lucide-react";
import type {
  ProjectCategory,
  ProjectItem,
  ProjectsContent,
} from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  content: ProjectsContent;
  quoteHref?: string;
}

const FILTER_OPTIONS: Array<"All" | ProjectCategory> = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
];

export function ProjectsSection({
  content,
  quoteHref = "/contact#quote",
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  const visibleProjects =
    activeCategory === "All"
      ? content.items
      : content.items.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="site-content-section scroll-mt-20 bg-offwhite sm:scroll-mt-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
              description={content.description}
            />
          </Reveal>

          <Reveal delay={0.1} className="w-full lg:w-auto">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-charcoal/10 bg-white p-1.5 sm:inline-flex"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "relative min-h-10 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:px-5",
                      isActive
                        ? "text-white"
                        : "text-muted hover:text-charcoal"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{
                          duration: prefersReduced ? 0 : 0.22,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="absolute inset-0 rounded-full bg-forest"
                      />
                    ) : null}
                    <span className="relative z-10">
                      {category === "All" ? "All concepts" : category}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-12">
          {visibleProjects.map((project, index) => {
            const isWideSpan =
              activeCategory === "All"
                ? index === 0 || index === 3
                : index % 2 === 0;

            return (
              <motion.article
                key={project.id}
                layout={prefersReduced !== true}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.38,
                  delay: prefersReduced ? 0 : Math.min(index * 0.055, 0.22),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "motion-gallery-card group",
                  isWideSpan ? "lg:col-span-7" : "lg:col-span-5"
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex h-full w-full flex-col text-left transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                >
                  <ImageReveal
                    className={cn(
                      "relative w-full rounded-2xl bg-forest/10 sm:rounded-3xl",
                      isWideSpan
                        ? "aspect-[16/10]"
                        : "aspect-[4/3.4] lg:aspect-[16/14.4]"
                    )}
                  >
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes={
                        isWideSpan
                          ? "(max-width: 1024px) 100vw, 58vw"
                          : "(max-width: 1024px) 100vw, 42vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                    />
                    <span className="absolute top-4 left-4 rounded-full border border-white/30 bg-charcoal/50 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md sm:top-5 sm:left-5">
                      Illustrative concept
                    </span>
                    <div className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-forest backdrop-blur-md transition-all duration-300 group-hover:bg-solar-yellow group-hover:text-forest-deep sm:right-5 sm:bottom-5">
                      <ArrowUpRight
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </ImageReveal>

                  <div className="mt-4 flex flex-1 flex-col justify-between px-1 sm:mt-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
                        <span className="font-semibold text-forest uppercase tracking-[0.1em]">
                          {project.category}
                        </span>
                        {project.location ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                              {project.location}
                            </span>
                          </>
                        ) : null}
                        {project.capacity ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums text-charcoal">
                              {project.capacity}
                            </span>
                          </>
                        ) : null}
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold text-charcoal transition-colors group-hover:text-forest sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </Container>

      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[70] flex items-end justify-center bg-charcoal/75 p-0 backdrop-blur-md sm:items-center sm:p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: 32, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? undefined
                  : { opacity: 0, y: 24, scale: 0.98 }
              }
              transition={{
                duration: prefersReduced ? 0 : 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex justify-center pt-3 pb-2 sm:hidden" aria-hidden="true">
                <span className="h-1.5 w-10 rounded-full bg-charcoal/20" />
              </div>

              <div className="relative aspect-[16/9] w-full bg-forest/10">
                <Image
                  src={selectedProject.image.src}
                  alt={selectedProject.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-charcoal shadow-sm transition-colors hover:bg-solar-yellow sm:top-4 sm:right-4"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-9">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
                  <span className="rounded-full bg-forest/10 px-3 py-1 font-semibold tracking-[0.12em] text-forest uppercase">
                    Illustrative concept
                  </span>
                  <span className="font-semibold text-forest uppercase tracking-[0.1em]">
                    {selectedProject.category}
                  </span>
                  {selectedProject.location ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.location}</span>
                    </>
                  ) : null}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2.5 font-display text-2xl font-semibold text-charcoal sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {selectedProject.summary}
                </p>

                {selectedProject.capacity || selectedProject.annualOutput ? (
                  <dl className="mt-5 grid grid-cols-2 gap-4 rounded-2xl bg-offwhite p-4 sm:mt-6 sm:p-5">
                    {selectedProject.capacity ? (
                      <div>
                        <dt className="text-xs text-muted">System Capacity</dt>
                        <dd className="mt-1 font-display text-base font-semibold tabular-nums text-forest sm:text-lg">
                          {selectedProject.capacity}
                        </dd>
                      </div>
                    ) : null}
                    {selectedProject.annualOutput ? (
                      <div>
                        <dt className="text-xs text-muted">Estimated Yield</dt>
                        <dd className="mt-1 font-display text-base font-semibold tabular-nums text-forest sm:text-lg">
                          {selectedProject.annualOutput}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                ) : null}

                <div className="mt-6">
                  <h4 className="font-sans text-xs font-semibold tracking-[0.14em] text-charcoal uppercase">
                    Illustrative planning considerations
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.scope.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-muted"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col-reverse gap-3 border-t border-charcoal/10 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-muted transition-colors hover:text-charcoal"
                  >
                    Close Preview
                  </button>
                  <Link
                    href={quoteHref}
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-solar-yellow px-6 py-3 text-sm font-semibold text-forest-deep transition-all active:scale-[0.98] hover:bg-solar-yellow-hover sm:w-auto"
                  >
                    <span>Plan for your property</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
