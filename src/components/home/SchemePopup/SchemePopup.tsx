"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { registerGsapPlugins } from "@/lib/gsap";

const POPUP_SEEN_KEY = "dk-solar-scheme-popup-seen";

export function SchemePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(POPUP_SEEN_KEY)) return;

    const timer = window.setTimeout(() => {
      sessionStorage.setItem(POPUP_SEEN_KEY, "true");
      setIsOpen(true);
    }, 18000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog || dialog.open) return;

    dialog.showModal();
    const { gsap } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;
    const context = gsap.context(() => {
      media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const card = cardRef.current;
        if (card) {
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 28, scale: 0.97 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.65, ease: "power3.out" }
          );
        }
      });
    }, dialog);

    return () => {
      media?.revert();
      context.revert();
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    if (dialogRef.current?.open) dialogRef.current.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="scheme-popup-title"
      aria-describedby="scheme-popup-description"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close();
        }
      }}
      onClose={() => setIsOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="scheme-popup fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-5xl overflow-y-auto rounded-3xl border-0 bg-transparent p-0 text-charcoal shadow-2xl backdrop:bg-forest-deep/75 backdrop:backdrop-blur-md sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:rounded-[2rem]"
    >
      <div
        ref={cardRef}
        className="scheme-popup-card relative grid min-h-[min(32rem,calc(100dvh-1.5rem))] overflow-hidden rounded-3xl bg-[#F7F5EF] sm:min-h-[min(34rem,calc(100dvh-2rem))] sm:rounded-[2rem] md:grid-cols-2"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close PM Surya Ghar information"
          className="absolute top-3.5 right-3.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-charcoal/45 text-white backdrop-blur-md transition-colors hover:bg-charcoal/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow sm:top-4 sm:right-4"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="scheme-popup-image relative min-h-44 overflow-hidden bg-forest-deep sm:min-h-56 md:min-h-full">
          <Image
            src="/images/home/roof-solar-srinagar.jpg"
            alt="Illustrative solar panels on a residential rooftop in Srinagar, India"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/10 to-forest-deep/15" />
          <p className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-forest-deep/55 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md sm:bottom-6 sm:left-6 sm:px-4 sm:py-2 sm:tracking-[0.18em]">
            Illustrative rooftop solar · India
          </p>
        </div>

        <div className="relative flex flex-col justify-center p-5 sm:p-8 lg:p-10">
          <p className="text-[11px] font-bold tracking-[0.18em] text-forest uppercase sm:text-xs">
            For eligible households
          </p>
          <h2
            id="scheme-popup-title"
            className="mt-3 font-display text-2xl font-semibold leading-[1.06] tracking-[-0.03em] text-charcoal sm:mt-4 sm:text-4xl"
          >
            Discover PM Surya Ghar.
          </h2>
          <p
            id="scheme-popup-description"
            className="mt-3.5 text-sm leading-relaxed text-charcoal/70 sm:mt-5 sm:text-base"
          >
            Explore the Government of India rooftop solar scheme. Check current
            eligibility and application details on the official portal. DK
            Solar can explain installation steps.
          </p>

          <div className="mt-5 rounded-2xl border border-forest/10 bg-white/75 p-4 sm:mt-6">
            <p lang="or" className="odia-text text-sm font-medium text-forest">
              ସୂର୍ଯ୍ୟରୁ ଶକ୍ତି, ଘରେ ଆଲୋକ
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-charcoal/60">
              Subsidy assistance depends on current eligibility and scheme
              rules.
            </p>
          </div>

          <div className="mt-5 flex flex-col items-stretch gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="https://pmsuryaghar.gov.in/"
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto"
            >
              Explore the official scheme
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <Link
              href="#pm-surya-ghar"
              onClick={close}
              className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-forest sm:justify-start"
            >
              See how DK Solar can help
            </Link>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-charcoal/45">
            DK Solar is an independent service provider. Image is illustrative.
          </p>
        </div>
      </div>
    </dialog>
  );
}
