"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MapPin, X } from "lucide-react";
import type {
  ProjectCategory,
  ProjectItem,
  ProjectsContent,
} from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  content: ProjectsContent;
}

const FILTER_OPTIONS: Array<"All" | ProjectCategory> = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
];

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    activeCategory === "All"
      ? content.items
      : content.items.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
          />

          <div
            role="tablist"
            aria-label="Filter solar projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-solar-mist p-1"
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
                    "rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
                    isActive
                      ? "bg-solar-navy text-white shadow-xs"
                      : "text-solar-slate hover:text-solar-navy"
                  )}
                >
                  {category === "All" ? "All Projects" : category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-solar-navy/30 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-navy"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-solar-mist">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-solar-slate">
                    <span className="font-semibold text-solar-green">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.location}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-4">
                    <h3 className="font-serif text-2xl font-semibold text-solar-navy transition-colors group-hover:text-solar-green">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 h-5 w-5 shrink-0 text-solar-slate transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-solar-navy"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-solar-slate">
                    {project.summary}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                    <div>
                      <dt className="text-xs text-solar-slate">
                        Installed Capacity
                      </dt>
                      <dd className="mt-1 text-sm font-semibold tabular-nums text-solar-navy">
                        {project.capacity}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-solar-slate">
                        Estimated Output
                      </dt>
                      <dd className="mt-1 text-sm font-semibold tabular-nums text-solar-navy">
                        {project.annualOutput}
                      </dd>
                    </div>
                  </dl>
                </div>
              </button>
            </article>
          ))}
        </div>
      </Container>

      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-solar-navy-deep/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-solar-mist">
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
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-solar-navy shadow-sm transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-7 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-solar-slate">
                <span className="font-semibold text-solar-green">
                  {selectedProject.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.location}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-serif text-2xl font-semibold text-solar-navy sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-solar-slate sm:text-base">
                {selectedProject.summary}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-lg bg-solar-mist p-5">
                <div>
                  <dt className="text-xs text-solar-slate">System Capacity</dt>
                  <dd className="mt-1 text-base font-semibold tabular-nums text-solar-navy">
                    {selectedProject.capacity}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-solar-slate">
                    Estimated Annual Yield
                  </dt>
                  <dd className="mt-1 text-base font-semibold tabular-nums text-solar-navy">
                    {selectedProject.annualOutput}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <h4 className="font-sans text-xs font-semibold tracking-[0.12em] text-solar-navy uppercase">
                  Engineering Scope
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.scope.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm text-solar-slate"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-solar-green"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-sm font-medium text-solar-slate transition-colors hover:text-solar-navy"
                >
                  Close Preview
                </button>
                <Link
                  href="#quote"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 rounded-lg bg-solar-amber px-5 py-2.5 text-sm font-semibold text-solar-navy transition-colors hover:bg-solar-amber-hover"
                >
                  Plan a Similar Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
