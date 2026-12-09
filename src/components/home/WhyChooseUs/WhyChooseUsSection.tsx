import type { WhyChooseUsContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";

interface WhyChooseUsSectionProps {
  content: WhyChooseUsContent;
}

export function WhyChooseUsSection({ content }: WhyChooseUsSectionProps) {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="relative overflow-hidden bg-[#F0EFE8] py-24 lg:py-36"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div
            className="self-start lg:col-span-5 lg:pt-4"
            data-home-gsap-reveal
          >
            <p className="text-xs font-bold tracking-[0.2em] text-forest uppercase">
              {content.eyebrow}
            </p>
            <div
              aria-hidden="true"
              className="mt-6 h-1 w-14 bg-solar-yellow"
            />
            <h2
              id="why-choose-us-heading"
              className="mt-7 max-w-xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-charcoal sm:text-5xl lg:text-6xl"
            >
              {content.headline}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              {content.description}
            </p>
            <p className="mt-12 border-t border-charcoal/15 pt-5 text-xs font-semibold tracking-[0.16em] text-forest uppercase">
              Local context. Clear next steps.
            </p>
          </div>

          <ol className="m-0 list-none border-t border-charcoal/15 p-0 lg:col-span-7">
            {content.items.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-charcoal/15 py-7 sm:grid-cols-[5rem_1fr] sm:gap-6 sm:py-9"
                data-home-gsap-reveal
              >
                <span
                  aria-hidden="true"
                  className="pt-0.5 font-display text-2xl font-semibold tabular-nums text-forest/45 sm:text-3xl"
                >
                  {item.index}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-charcoal transition-colors duration-300 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
