"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AboutContent } from "@/types/content";
import { Container } from "@/components/shared/Container/Container";
import { Reveal } from "@/components/animations/Reveal";
import { registerGsapPlugins } from "@/lib/gsap";

interface AboutSectionProps {
  content: AboutContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const { gsap } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const context = gsap.context(() => {
      media = gsap.matchMedia();

      const animateScene = (withParallax: boolean) => {
        const house = scene.querySelector<HTMLElement>("[data-about-house]");
        const photo = scene.querySelector<HTMLElement>(".about-solar-photo");

        if (!house || !photo) return;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: "top 88%",
            end: "top 32%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        if (withParallax) {
          timeline.fromTo(
            photo,
            { yPercent: 3, scale: 1.04 },
            { yPercent: -3, scale: 1.08, ease: "none" },
            0
          );
        }

        timeline.fromTo(
          house,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            immediateRender: false,
          },
          0
        );
      };

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => animateScene(true)
      );
      media.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => animateScene(false)
      );
    }, scene);

    return () => {
      media?.revert();
      context.revert();
    };
  }, []);

  return (
    <section id="about" className="bg-offwhite py-24 lg:py-36">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div
              ref={sceneRef}
              data-about-solar-scene
              className="about-solar-scene relative aspect-[4/3.5] w-full overflow-hidden bg-forest-deep sm:aspect-[4/3]"
              role="img"
              aria-label={content.image.alt}
            >
              <div
                data-about-house
                className="about-solar-house absolute inset-0"
                aria-hidden="true"
              >
                <Image
                  src={content.image.src}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="about-solar-photo object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-forest-deep/10" />
              <div className="absolute top-5 left-5 z-10 border-l border-solar-yellow pl-3 text-[10px] font-semibold tracking-[0.18em] text-white uppercase sm:top-7 sm:left-7">
                India · Illustrative
              </div>
              <p lang="or" className="odia-text absolute right-5 bottom-5 z-10 text-sm text-white sm:right-7 sm:bottom-7">
                ଆସନ୍ତୁ, ସୌର ଶକ୍ତି ଆପଣାନ୍ତୁ
              </p>
            </div>
            <p className="mt-3 text-xs text-muted">
              Illustrative photo only — not a DK Solar customer installation.
              {" "}Photo:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Rooftop_Solar_panels_on_homes_in_Mehsana,_Gujarat,_India.jpg"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-forest"
              >
                Nizil Shah / Wikimedia Commons
              </a>
              {" "}·{" "}
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-forest"
              >
                CC BY-SA 4.0
              </a>
            </p>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-4">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                {content.eyebrow}
              </p>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-charcoal sm:text-5xl lg:text-6xl">
                {content.headline}
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="mt-7 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.28} className="mt-8 grid gap-6 border-y border-charcoal/15 py-6 sm:grid-cols-2">
              {content.strengths.map((strength) => (
                <div key={strength.title}>
                  <h3 className="font-display text-base font-semibold text-charcoal">
                    {strength.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {strength.description}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.34} className="mt-8 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-sm text-sm font-medium leading-relaxed text-forest">
                {content.mission}
              </p>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 font-display text-sm font-semibold text-forest transition-colors hover:text-forest-mid"
              >
                <span>Our approach</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
