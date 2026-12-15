"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, MoveHorizontal } from "lucide-react";
import { Container } from "@/components/shared/Container/Container";
import type { MediaAsset } from "@/types/content";

interface SolarTransformationSectionProps {
  image: MediaAsset;
}

export function SolarTransformationSection({ image }: SolarTransformationSectionProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(54);

  const updatePositionFromPointer = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;

    const { left, width } = frame.getBoundingClientRect();
    const nextPosition = ((clientX - left) / width) * 100;
    setPosition(Math.round(Math.min(92, Math.max(8, nextPosition))));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePositionFromPointer(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      updatePositionFromPointer(event.clientX);
    }
  };

  return (
    <section
      id="solar-transformation"
      className="relative overflow-hidden bg-offwhite py-12 sm:py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-10rem] h-[22rem] w-[22rem] rounded-full bg-solar-yellow/20 blur-[100px] sm:h-[28rem] sm:w-[28rem] sm:blur-[120px]"
        data-home-gsap-parallax
      />
      <Container className="relative z-10">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div
            data-home-gsap-reveal
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-forest uppercase">
              Rooftop solar · Howrah, India
            </p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-charcoal sm:mt-5 sm:text-5xl lg:text-6xl">
              One rooftop.
              <br />
              <span className="text-forest-mid">A solar possibility.</span>
            </h2>
          </div>
          <div
            data-home-gsap-reveal
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="text-sm leading-relaxed text-charcoal/75 sm:text-lg">
              Explore the same Indian rooftop with and without an illustrative
              solar-panel layout. Drag the divider to preview the concept, then
              plan around your own property.
            </p>
            <Link
              href="#quote"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-charcoal sm:mt-6"
            >
              Talk through your roof options
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          data-home-gsap-reveal
          className="solar-compare-card mt-7 border-y border-charcoal/15 py-4 sm:mt-8 lg:mt-12"
        >
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            className="solar-compare-frame relative isolate aspect-[4/3.2] overflow-hidden rounded-2xl sm:aspect-[16/8.5]"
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
                src={image.src}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 90vw"
                className="object-cover"
              />
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 1280 853"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id="howrah-solar-glass" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#315B68" />
                    <stop offset="0.5" stopColor="#183744" />
                    <stop offset="1" stopColor="#0A1E27" />
                  </linearGradient>
                  <filter id="howrah-solar-shadow" x="-20%" y="-20%" width="140%" height="150%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
                    <feOffset dy="7" />
                    <feComponentTransfer>
                      <feFuncA type="linear" slope="0.45" />
                    </feComponentTransfer>
                    <feMerge>
                      <feMergeNode />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <clipPath id="howrah-solar-array">
                    <path d="M690 575 L1040 596 L1020 694 L672 672 Z" />
                  </clipPath>
                </defs>
                <g filter="url(#howrah-solar-shadow)">
                  <path
                    d="M690 575 L1040 596 L1020 694 L672 672 Z"
                    fill="url(#howrah-solar-glass)"
                    stroke="#D3E5E5"
                    strokeOpacity="0.9"
                    strokeWidth="4"
                  />
                  <g
                    clipPath="url(#howrah-solar-array)"
                    fill="none"
                    stroke="#D3E5E5"
                    strokeOpacity="0.62"
                    strokeWidth="3"
                  >
                    <path d="M681 624 L1030 645 M672 672 L1020 694" />
                    <path d="M778 580 L760 677 M865 585 L846 683 M952 591 L933 688" />
                  </g>
                  <path
                    d="M695 579 L1036 600"
                    fill="none"
                    stroke="#F7E5A0"
                    strokeOpacity="0.72"
                    strokeWidth="3"
                  />
                </g>
              </svg>
            </div>
            <div
              className="solar-compare-divider absolute inset-y-0 z-10"
              style={{ left: `${position}%` }}
              aria-hidden="true"
            >
              <span className="solar-compare-handle">
                <MoveHorizontal className="h-5 w-5" />
              </span>
            </div>

            <span className="absolute top-3 left-3 z-20 rounded-md border border-white/15 bg-charcoal/75 px-2.5 py-1.5 text-[10px] leading-tight font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md sm:top-6 sm:left-6 sm:px-3.5 sm:py-2 sm:text-xs sm:tracking-[0.14em]">
              Before · Existing
            </span>
            <span className="absolute top-3 right-3 z-20 rounded-md border border-white/15 bg-forest/80 px-2.5 py-1.5 text-[10px] leading-tight font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md sm:top-6 sm:right-6 sm:px-3.5 sm:py-2 sm:text-xs sm:tracking-[0.14em]">
              After · Solar
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3 px-1 pb-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-start sm:gap-4">
              <label
                htmlFor="solar-compare"
                className="text-xs leading-relaxed text-charcoal/75 sm:text-sm"
              >
                Drag image or slide to compare
              </label>
              <div className="inline-flex items-center gap-1 rounded-lg bg-charcoal/6 p-1">
                <button
                  type="button"
                  onClick={() => setPosition(88)}
                  className={`min-h-9 rounded-md px-3 text-xs font-semibold transition-colors ${
                    position >= 75
                      ? "bg-white text-forest shadow-xs"
                      : "text-charcoal/70 hover:text-charcoal"
                  }`}
                >
                  Existing
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(14)}
                  className={`min-h-9 rounded-md px-3 text-xs font-semibold transition-colors ${
                    position <= 25
                      ? "bg-forest text-white shadow-xs"
                      : "text-charcoal/70 hover:text-charcoal"
                  }`}
                >
                  Solar
                </button>
              </div>
            </div>
            <input
              id="solar-compare"
              type="range"
              min="8"
              max="92"
              value={position}
              onChange={(event) => setPosition(Number(event.target.value))}
              aria-label="Reveal the illustrative solar-panel layout"
              aria-valuetext={`Divider at ${position}% from the left; solar concept shown on the right`}
              className="solar-compare-range min-h-11 w-full sm:w-64"
            />
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-charcoal/55">
          The same Howrah rooftop photo is shown on both sides. The panels are
          an illustrative overlay, not an actual installation or site-specific
          design. Photo by{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Urban_Rooftop_View_-_Andul_1st_Bye_Lane_Area_-_Howrah_2023-12-12_00140.jpg"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-forest"
          >
            Gangulybiswarup / Wikimedia Commons
          </a>
          {" "}under{" "}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-forest"
          >
            CC BY 4.0
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
