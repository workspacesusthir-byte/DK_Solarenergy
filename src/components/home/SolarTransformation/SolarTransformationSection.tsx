"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MoveHorizontal } from "lucide-react";
import { Container } from "@/components/shared/Container/Container";
import type { MediaAsset } from "@/types/content";

interface SolarTransformationSectionProps {
  image: MediaAsset;
  solarExampleImage: MediaAsset;
}

export function SolarTransformationSection({
  image,
  solarExampleImage,
}: SolarTransformationSectionProps) {
  const [position, setPosition] = useState(54);

  return (
    <section
      id="solar-transformation"
      className="relative overflow-hidden bg-[#F0EDE3] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-10rem] h-[28rem] w-[28rem] rounded-full bg-solar-yellow/20 blur-[120px]"
      />
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div
            data-home-gsap-reveal
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-forest uppercase">
              Rooftop solar · India
            </p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-charcoal sm:text-5xl lg:text-6xl">
              Every roof
              <br />
              <span className="text-forest-mid">asks a different question.</span>
            </h2>
          </div>
          <div
            data-home-gsap-reveal
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="text-base leading-relaxed text-charcoal/70 sm:text-lg">
              Roof shape, shade, space, and electricity use all matter. Compare
              these two illustrative Indian rooftop photographs, then start a
              conversation about your own property.
            </p>
            <Link
              href="#quote"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-forest transition-colors hover:text-charcoal"
            >
              Talk through your roof options
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          data-home-gsap-reveal
          className="solar-compare-card mt-12 border-y border-charcoal/15 py-4 lg:mt-16"
        >
          <div
            className="solar-compare-frame relative isolate aspect-[4/3] overflow-hidden sm:aspect-[16/8.5]"
          >
            <Image
              src={image.src}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 90vw"
              className="object-cover"
            />
            <div
              className="solar-compare-after absolute inset-0"
              style={{ clipPath: `inset(0 0 0 ${position}%)` }}
            >
              <Image
                src={solarExampleImage.src}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-forest-deep/10" />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-forest-deep/75 via-forest-deep/20 to-transparent"
            />
            <div
              className="solar-compare-divider absolute inset-y-0 z-10"
              style={{ left: `${position}%` }}
              aria-hidden="true"
            >
              <span className="solar-compare-handle">
                <MoveHorizontal className="h-5 w-5" />
              </span>
            </div>

            <span className="absolute top-4 left-3 z-20 max-w-[44%] border-l border-solar-yellow bg-charcoal/70 px-2 py-1.5 text-center text-[8px] leading-tight font-bold tracking-[0.1em] text-white uppercase backdrop-blur-md sm:top-7 sm:left-7 sm:max-w-none sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em]">
              Urban roof context · Mehsana
            </span>
            <span className="absolute top-4 right-3 z-20 max-w-[44%] border-l border-solar-yellow bg-forest/75 px-2 py-1.5 text-center text-[8px] leading-tight font-bold tracking-[0.1em] text-white uppercase backdrop-blur-md sm:top-7 sm:right-7 sm:max-w-none sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em]">
              Solar roof context · Srinagar
            </span>
            <div className="absolute right-5 bottom-5 left-5 z-20 flex items-end justify-between gap-5 sm:right-8 sm:bottom-8 sm:left-8">
              <div className="max-w-lg">
                <p lang="or" className="odia-text text-sm text-solar-yellow">
                  ଘରେ ଘରେ ସୌର ଶକ୍ତି
                </p>
                <p className="mt-2 font-display text-xl font-semibold text-white sm:text-3xl">
                  Two different roofs. No before-and-after claim.
                </p>
              </div>
              <ArrowUpRight
                className="mb-1 hidden h-7 w-7 text-solar-yellow sm:block"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="grid gap-4 px-1 pt-5 pb-2 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
            <label
              htmlFor="solar-compare"
              className="text-sm leading-relaxed text-charcoal/75"
            >
              Drag to compare two different illustrative rooftop photographs.
              On a phone, use the slider or its arrow-key controls.
            </label>
            <input
              id="solar-compare"
              type="range"
              min="8"
              max="92"
              value={position}
              onChange={(event) => setPosition(Number(event.target.value))}
              aria-label="Reveal the illustrative rooftop solar photograph"
              aria-valuetext={`${position}% of the Srinagar rooftop image revealed`}
              className="solar-compare-range min-h-11 w-full sm:w-64"
            />
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-charcoal/55">
          These are separate stock photographs, not a before-and-after pair,
          site plan, DK Solar installation, or promise of savings.
        </p>
      </Container>
    </section>
  );
}
