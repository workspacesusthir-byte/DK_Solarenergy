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
    <section
      id="projects"
      className="scroll-mt-20 bg-forest-deep py-16 text-white sm:scroll-mt-24 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 sm:gap-8 sm:pb-10 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-solar-lime uppercase sm:text-xs">
              <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
              <span>{content.eyebrow}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-4xl lg:text-[3.25rem]">
              {content.headline}
            </h2>
            {content.description ? (
              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                {content.description}
              </p>
            ) : null}
          </Reveal>

          <Reveal delay={0.08} className="w-full lg:w-auto">
            <div
              role="tablist"
              aria-label="Filter solar concepts by category"
              className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/14 bg-white/[0.05] p-1.5 sm:inline-flex"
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
                        ? "text-forest-deep"
                        : "text-white/75 hover:text-white"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-solar-yellow"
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

        {/* Editorial Asymmetrical Concept Grid */}
        <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12">
          {visibleProjects.map((project, index) => {
            const isWideSpan =
              activeCategory === "All"
                ? index === 0 || index === 3
                : index % 2 === 0;

            return (
              <motion.article
                key={project.id}
                layout={prefersReduced !== true}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.48,
                  delay: prefersReduced ? 0 : Math.min(index * 0.06, 0.24),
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
                  className="flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] text-left transition-all duration-300 hover:border-solar-yellow/35 hover:bg-white/[0.06] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solar-yellow sm:rounded-[2rem]"
                >
                  <ImageReveal
                    className={cn(
                      "relative w-full bg-forest",
                      isWideSpan
                        ? "aspect-[16/10]"
                        : "aspect-[4/3.3] lg:aspect-[16/14]"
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
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/15 to-transparent"
                    />
                    <div className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-solar-yellow text-forest-deep transition-transform duration-300 group-hover:scale-105 sm:right-5 sm:bottom-5">
                      <ArrowUpRight
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </ImageReveal>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-white/65 sm:text-xs">
                        <span className="font-semibold tracking-[0.14em] text-solar-lime uppercase">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Illustrative concept</span>
                        {project.location ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-white/80">
                              <MapPin className="h-3.5 w-3.5 text-solar-yellow" aria-hidden="true" />
                              {project.location}
                            </span>
                          </>
                        ) : null}
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold text-white transition-colors group-hover:text-solar-yellow sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/72">
                        {project.summary}
                      </p>
                    </div>

                    {project.capacity || project.annualOutput ? (
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-white/10 pt-4 text-xs">
                        {project.capacity ? (
                          <span className="font-display font-semibold tabular-nums text-solar-yellow">
                            {project.capacity}
                          </span>
                        ) : null}
                        {project.annualOutput ? (
                          <span className="tabular-nums text-white/70">
                            {project.annualOutput}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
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
            className="fixed inset-0 z-[70] flex items-end justify-center bg-forest-deep/80 p-0 backdrop-blur-md sm:items-center sm:p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={
                prefersReduced ? false : { opacity: 0, y: 32, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced ? undefined : { opacity: 0, y: 24, scale: 0.98 }
              }
              transition={{
                duration: prefersReduced ? 0 : 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white text-charcoal shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div
                className="flex justify-center pt-3 pb-2 sm:hidden"
                aria-hidden="true"
              >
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
                  aria-label="Close concept details"
                  className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-charcoal shadow-sm transition-colors hover:bg-solar-yellow sm:top-4 sm:right-4"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-9">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
                  <span className="font-semibold tracking-[0.14em] text-forest uppercase">
                    {selectedProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Illustrative concept</span>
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
                        <dt className="text-xs text-muted">Indicative Capacity</dt>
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
