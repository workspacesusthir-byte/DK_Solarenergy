import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ServicesContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";

interface ServicesSectionProps {
  content: ServicesContent;
}

export function ServicesSection({ content }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-y border-slate-200/80 bg-solar-mist py-20 lg:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={content.eyebrow}
            headline={content.headline}
            description={content.description}
          />
          <Link
            href="#quote"
            className="inline-flex items-center gap-2 rounded-lg border border-solar-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-solar-navy whitespace-nowrap shrink-0 transition-colors hover:border-solar-navy hover:bg-solar-navy hover:text-white"
          >
            Compare System Options
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {content.items.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-solar-navy/30 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-solar-navy/5">
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-7 lg:p-8">
                <p className="text-xs font-semibold tabular-nums tracking-[0.12em] text-solar-green">
                  {service.index} · SOLAR SERVICE
                </p>

                <h3 className="mt-2 font-serif text-2xl font-semibold text-solar-navy">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-solar-slate">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-solar-navy/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-solar-green"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-2">
                  <Link
                    href={`/?service=${encodeURIComponent(service.serviceType)}#quote`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-solar-navy transition-colors group-hover:text-solar-green"
                  >
                    Request a Free Quote
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
