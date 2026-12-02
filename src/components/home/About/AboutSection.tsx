import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AboutContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";

interface AboutSectionProps {
  content: AboutContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative min-h-[340px] overflow-hidden rounded-xl bg-solar-mist lg:col-span-5 lg:min-h-full">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-solar-slate">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {content.strengths.map((strength) => (
                <div
                  key={strength.title}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <h3 className="font-sans text-sm font-semibold text-solar-navy sm:col-span-4">
                    {strength.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-solar-slate sm:col-span-8">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="#quote"
                className="inline-flex items-center gap-2 text-sm font-semibold text-solar-navy transition-colors hover:text-solar-green"
              >
                Schedule a Site Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
