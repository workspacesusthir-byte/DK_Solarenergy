"use client";

import { useEffect, useRef } from "react";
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

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const sun = scene.querySelector<SVGCircleElement>(
          "[data-about-sun-transfer]"
        );
        const bulb = scene.querySelector<SVGGElement>(
          "[data-about-lamp-glow]"
        );
        const beam = scene.querySelector<SVGPathElement>(
          "[data-about-lamp-beam]"
        );
        const city = scene.querySelector<SVGGElement>(
          "[data-about-journey-city]"
        );

        if (!sun || !bulb || !beam || !city) return;

        gsap.set(bulb, {
          autoAlpha: 0,
          scale: 0.82,
          transformOrigin: "50% 50%",
        });
        gsap.set(beam, { autoAlpha: 0.1 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: "top 92%",
            end: "center 42%",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(
            sun,
            {
              attr: { cx: 485, cy: 54 },
              autoAlpha: 0,
              scale: 0.72,
              transformOrigin: "50% 50%",
            },
            {
              attr: { cx: 222, cy: 168 },
              autoAlpha: 1,
              scale: 1,
              duration: 0.68,
              ease: "none",
              immediateRender: false,
            },
            0
          )
          .to(sun, { autoAlpha: 0, duration: 0.14, ease: "none" }, 0.68)
          .fromTo(
            bulb,
            { autoAlpha: 0, scale: 0.82, transformOrigin: "50% 50%" },
            {
              autoAlpha: 1,
              scale: 1.04,
              duration: 0.34,
              ease: "none",
              immediateRender: false,
            },
            0.58
          )
          .fromTo(
            beam,
            { autoAlpha: 0.1 },
            {
              autoAlpha: 0.78,
              duration: 0.3,
              ease: "none",
              immediateRender: false,
            },
            0.68
          )
          .fromTo(
            city,
            { yPercent: 1.5 },
            { yPercent: -1.5, duration: 1, ease: "none" },
            0
          );
      });
    }, scene);

    return () => {
      media?.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="about-journey-section relative isolate overflow-hidden py-12 text-white sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div
              ref={sceneRef}
              className="about-journey-scene relative aspect-[4/3.3] w-full sm:aspect-[4/3]"
              role="img"
              aria-label="Illustration of the sun's path into a solar streetlight above an urban roofline"
            >
              <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 600 480"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <radialGradient id="about-sky-glow">
                    <stop offset="0" stopColor="#F4C430" stopOpacity="0.18" />
                    <stop offset="1" stopColor="#F4C430" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="about-panel-glass" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#2B6670" />
                    <stop offset="1" stopColor="#0B2630" />
                  </linearGradient>
                  <linearGradient id="about-pole-metal" x1="0" x2="1">
                    <stop offset="0" stopColor="#A8B9B0" />
                    <stop offset="0.48" stopColor="#F4F1D9" />
                    <stop offset="1" stopColor="#758D83" />
                  </linearGradient>
                  <radialGradient id="about-lamp-halo">
                    <stop offset="0" stopColor="#FFF2B0" stopOpacity="0.92" />
                    <stop offset="0.36" stopColor="#F4C430" stopOpacity="0.34" />
                    <stop offset="1" stopColor="#F4C430" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="about-lamp-cone" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#FFECA1" stopOpacity="0.34" />
                    <stop offset="1" stopColor="#F4C430" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="about-ground-halo">
                    <stop offset="0" stopColor="#F4C430" stopOpacity="0.28" />
                    <stop offset="1" stopColor="#F4C430" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <ellipse
                  cx="365"
                  cy="148"
                  rx="206"
                  ry="192"
                  fill="url(#about-sky-glow)"
                />
                <circle cx="92" cy="106" r="1.5" fill="#D9E7D9" opacity="0.6" />
                <circle cx="188" cy="65" r="1.2" fill="#D9E7D9" opacity="0.45" />
                <circle cx="523" cy="164" r="1.4" fill="#D9E7D9" opacity="0.5" />

                <g data-about-journey-city>
                  <path
                    d="M0 370 L48 347 L88 360 L126 326 L168 350 L205 336 L246 365 L287 341 L332 360 L369 333 L414 354 L455 326 L502 350 L548 333 L600 356 V480 H0 Z"
                    fill="#0A1B19"
                    opacity="0.7"
                  />
                  <path
                    d="M0 396 H41 V358 H82 V386 H110 V343 H148 V392 H176 V367 H209 V402 H246 V352 H279 V387 H310 V364 H350 V399 H385 V347 H424 V389 H457 V359 H493 V401 H526 V368 H565 V394 H600 V480 H0 Z"
                    fill="#091714"
                  />
                  <path
                    d="M0 438 L112 404 L210 430 L312 398 L415 434 L520 405 L600 426 V480 H0 Z"
                    fill="#10231F"
                  />
                  <path
                    d="M12 435 L119 404 L216 429 L111 458 Z"
                    fill="url(#about-panel-glass)"
                    stroke="#6B9286"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M45 425 L143 449 M80 414 L178 439 M75 417 L63 444 M111 406 L99 454 M146 414 L134 462 M181 423 L169 470"
                    fill="none"
                    stroke="#A8C6B9"
                    strokeOpacity="0.34"
                    strokeWidth="1"
                  />
                  <circle cx="59" cy="375" r="2" fill="#E9B94A" opacity="0.72" />
                  <circle cx="131" cy="366" r="2" fill="#E9B94A" opacity="0.62" />
                  <circle cx="267" cy="382" r="2" fill="#E9B94A" opacity="0.55" />
                  <circle cx="403" cy="377" r="2" fill="#E9B94A" opacity="0.62" />
                  <circle cx="548" cy="386" r="2" fill="#E9B94A" opacity="0.56" />
                </g>

                <ellipse
                  cx="222"
                  cy="405"
                  rx="116"
                  ry="25"
                  fill="url(#about-ground-halo)"
                />
                <path
                  data-about-lamp-beam
                  d="M212 180 L132 397 Q220 428 310 397 L232 180 Z"
                  fill="url(#about-lamp-cone)"
                  opacity="0.1"
                />

                <path
                  d="M356 133 V423"
                  fill="none"
                  stroke="#D8E4D9"
                  strokeLinecap="round"
                  strokeWidth="9"
                />
                <path
                  d="M356 156 C325 145 277 151 230 165"
                  fill="none"
                  stroke="url(#about-pole-metal)"
                  strokeLinecap="round"
                  strokeWidth="7"
                />
                <path
                  d="M356 126 V101"
                  fill="none"
                  stroke="url(#about-pole-metal)"
                  strokeWidth="6"
                />
                <path
                  d="M334 423 H378"
                  stroke="#F4C430"
                  strokeLinecap="round"
                  strokeOpacity="0.7"
                  strokeWidth="2"
                />

                <g stroke="#D8ECE1" strokeWidth="2">
                  <path
                    d="M318 77 L463 95 L446 137 L302 119 Z"
                    fill="url(#about-panel-glass)"
                  />
                  <path d="M329 80 L314 121 M365 84 L349 126 M402 88 L386 131 M438 92 L422 135" />
                  <path d="M309 99 L454 117" />
                </g>
                <path
                  d="M312 74 L464 93"
                  fill="none"
                  stroke="#F4C430"
                  strokeLinecap="round"
                  strokeWidth="3"
                />

                <path
                  d="M207 164 Q222 157 237 164 L246 175 Q224 183 202 175 Z"
                  fill="#253C36"
                  stroke="#F4C430"
                  strokeWidth="2"
                />
                <g data-about-lamp-glow>
                  <circle cx="222" cy="168" r="58" fill="url(#about-lamp-halo)" />
                  <circle
                    cx="222"
                    cy="168"
                    r="13"
                    fill="#FFF6CF"
                    stroke="#F4C430"
                    strokeWidth="2"
                  />
                  <path
                    d="M222 147 V139 M202 155 L197 150 M242 155 L247 150 M200 174 L192 176 M244 174 L252 176"
                    fill="none"
                    stroke="#FFE28A"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </g>
                <circle
                  data-about-sun-transfer
                  cx="485"
                  cy="54"
                  r="13"
                  fill="#FFF2B0"
                  opacity="0"
                />
              </svg>
              <p className="absolute bottom-4 left-2 text-[10px] font-semibold tracking-[0.16em] text-solar-yellow uppercase sm:bottom-7 sm:left-4">
                Sunlight to evening
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase sm:text-xs">
                <span
                  aria-hidden="true"
                  className="h-px w-5 bg-solar-yellow sm:w-7"
                />
                {content.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="mt-3.5 max-w-xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:mt-4 sm:text-4xl lg:text-[3.25rem]"
              >
                {content.headline}
              </h2>
            </Reveal>

            <Reveal
              delay={0.12}
              className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-5 sm:text-base lg:text-lg"
            >
              <p>{content.paragraphs[0]}</p>
            </Reveal>

            <Reveal
              delay={0.24}
              className="mt-7 grid grid-cols-2 border-y border-white/15 py-5 sm:mt-8"
            >
              {content.strengths.slice(0, 2).map((strength, index) => (
                <div
                  key={strength.title}
                  className={index === 1 ? "border-l border-white/15 pl-4 sm:pl-7" : "pr-4 sm:pr-7"}
                >
                  <p className="text-[10px] font-semibold tabular-nums tracking-[0.18em] text-solar-yellow">
                    0{index + 1}
                  </p>
                  <p className="mt-2 font-display text-sm font-semibold text-white sm:text-base">
                    {strength.title}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.32} className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                href="#pm-surya-ghar"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-6 py-3 text-sm font-semibold text-forest-deep transition-all active:scale-[0.98] hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solar-yellow"
              >
                <span>PM Surya Ghar guidance</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center justify-center px-2 text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-solar-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:justify-start"
              >
                Our approach
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
