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
      className="relative overflow-hidden bg-[#F0EDE3] py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-10rem] h-[28rem] w-[28rem] rounded-full bg-solar-yellow/20 blur-[120px]"
        data-home-gsap-parallax
      />
      <Container className="relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div
            data-home-gsap-reveal
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-forest uppercase">
              Rooftop solar · Howrah, India
            </p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-charcoal sm:text-5xl lg:text-6xl">
              One rooftop.
              <br />
              <span className="text-forest-mid">A solar possibility.</span>
            </h2>
          </div>
          <div
            data-home-gsap-reveal
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="text-base leading-relaxed text-charcoal/70 sm:text-lg">
              Explore the same Indian rooftop with and without an illustrative
              solar-panel layout. Drag the divider to preview the concept, then
              plan around your own property.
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
          className="solar-compare-card mt-8 border-y border-charcoal/15 py-4 lg:mt-12"
        >
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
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

            <span className="absolute top-4 left-3 z-20 max-w-[44%] border-l border-solar-yellow bg-charcoal/70 px-2 py-1.5 text-center text-[8px] leading-tight font-bold tracking-[0.1em] text-white uppercase backdrop-blur-md sm:top-7 sm:left-7 sm:max-w-none sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em]">
              Before · Existing rooftop
            </span>
            <span className="absolute top-4 right-3 z-20 max-w-[44%] border-l border-solar-yellow bg-forest/75 px-2 py-1.5 text-center text-[8px] leading-tight font-bold tracking-[0.1em] text-white uppercase backdrop-blur-md sm:top-7 sm:right-7 sm:max-w-none sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em]">
              After · Solar concept
            </span>
          </div>

          <div className="grid gap-4 px-1 pt-5 pb-2 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
            <label
              htmlFor="solar-compare"
              className="text-sm leading-relaxed text-charcoal/75"
            >
              Drag the image or slider to compare. Arrow keys work too.
            </label>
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
