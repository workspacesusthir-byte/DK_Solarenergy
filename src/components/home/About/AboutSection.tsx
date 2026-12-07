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
        const sky = scene.querySelector<HTMLElement>(".about-solar-sky");
        const house = scene.querySelector<HTMLElement>("[data-about-house]");
        const bulb = scene.querySelector<HTMLElement>("[data-about-bulb]");
        const glow = scene.querySelector<HTMLElement>("[data-about-bulb-glow]");

        if (!sky || !house || !bulb || !glow) return;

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
            sky,
            { yPercent: 4 },
            { yPercent: -4, ease: "none" },
            0
          );
        }

        timeline
          .fromTo(
            house,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
            0
          )
          .fromTo(
            bulb,
            { autoAlpha: 0.55, scale: 0.88 },
            { autoAlpha: 0.92, scale: 1, ease: "none" },
            0.3
          )
          .fromTo(
            glow,
            { autoAlpha: 0.2, scale: 0.85 },
            { autoAlpha: 0.68, scale: 1, ease: "none" },
            0.3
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
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div
              ref={sceneRef}
              data-about-solar-scene
              className="about-solar-scene relative aspect-[4/4.6] w-full overflow-hidden rounded-3xl"
              role="img"
              aria-label={content.image.alt}
            >
              <div className="about-solar-sky absolute inset-0" />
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
              <div
                data-about-bulb-glow
                className="about-solar-glow absolute"
                aria-hidden="true"
              />
              <div
                data-about-bulb
                className="about-solar-bulb absolute"
                aria-hidden="true"
              >
                <svg viewBox="0 0 120 160" fill="none">
                  <path
                    d="M60 7C30.7 7 11 28.1 11 54.2c0 18.4 10.1 29.7 21.3 42.6 6 6.9 9.7 13.3 10.8 22.2h33.8c1.1-8.9 4.8-15.3 10.8-22.2C99 83.9 109 72.6 109 54.2 109 28.1 89.3 7 60 7Z"
                    fill="url(#bulb-fill)"
                    stroke="#FFF3C4"
                    strokeWidth="3"
                  />
                  <path
                    d="M45 124h30m-27 10h24m-19 10h14"
                    stroke="#F5C85B"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M60 28v21m-20-9 12 16m28-16L68 56"
                    stroke="#FFF9DF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".85"
                  />
                  <defs>
                    <radialGradient
                      id="bulb-fill"
                      cx="0"
                      cy="0"
                      r="1"
                      gradientTransform="matrix(41 58 -47 33 47 39)"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#FFF9D8" />
                      <stop offset=".52" stopColor="#FFD66E" />
                      <stop offset="1" stopColor="#F4A832" />
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div className="about-solar-photo-shade absolute inset-0" />
              <div className="absolute top-5 left-5 z-10 rounded-full border border-white/30 bg-forest/45 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-white backdrop-blur-md">
                ODISHA · ROOFTOP SOLAR
              </div>
              <p lang="or" className="odia-text absolute right-5 bottom-5 z-10 rounded-full border border-white/20 bg-forest/75 px-4 py-2 text-sm text-solar-yellow backdrop-blur-md">
                ଆସନ୍ତୁ, ସୌର ଶକ୍ତି ଆପଣାନ୍ତୁ
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6 lg:pt-6">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                {content.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
                {content.headline}
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="mt-7 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.28} className="mt-8 grid gap-6 sm:grid-cols-2">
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

            <Reveal delay={0.34} className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 font-display text-sm font-semibold text-forest transition-colors hover:text-forest-mid"
              >
                <span>Learn about our approach</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest text-solar-yellow transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
