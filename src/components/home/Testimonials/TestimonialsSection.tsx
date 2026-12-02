import type { TestimonialsContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";

interface TestimonialsSectionProps {
  content: TestimonialsContent;
}

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          headline={content.headline}
          description={content.description}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {content.items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-8"
            >
              <div>
                <p className="text-xs font-semibold text-solar-green">
                  {item.systemMeta}
                </p>
                <blockquote className="mt-4 text-base leading-relaxed text-solar-navy">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-8 border-t border-slate-100 pt-5">
                <p className="text-sm font-semibold text-solar-navy">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs text-solar-slate">
                  {item.role} · {item.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
