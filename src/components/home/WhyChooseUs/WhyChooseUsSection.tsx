import Image from "next/image";
import type { WhyChooseUsContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { SectionHeader } from "@/components/shared/SectionHeader/SectionHeader";

interface WhyChooseUsSectionProps {
  content: WhyChooseUsContent;
}

export function WhyChooseUsSection({ content }: WhyChooseUsSectionProps) {
  return (
    <section className="bg-solar-navy py-20 text-white lg:py-28">
      <Container>
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-5">
            <SectionHeader
              eyebrow={content.eyebrow}
              headline={content.headline}
              description={content.description}
              tone="dark"
            />

            <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-solar-navy-soft lg:mt-10">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {content.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-white/12 bg-solar-navy-soft/75 p-7 transition-colors duration-200 hover:border-solar-amber/45"
              >
                <div>
                  <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.14em] text-solar-amber">
                    {item.index}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-8 h-px w-10 bg-solar-green"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
