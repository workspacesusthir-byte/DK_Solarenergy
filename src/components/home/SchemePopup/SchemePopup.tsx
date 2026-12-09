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
      className="scheme-popup fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-[2rem] border-0 bg-transparent p-0 text-charcoal shadow-2xl backdrop:bg-forest-deep/75 backdrop:backdrop-blur-md"
    >
      <div
        ref={cardRef}
        className="scheme-popup-card relative grid min-h-[min(34rem,calc(100dvh-2rem))] overflow-hidden rounded-[2rem] bg-[#F7F5EF] md:grid-cols-2"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close PM Surya Ghar information"
          className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-charcoal/35 text-white backdrop-blur-md transition-colors hover:bg-charcoal/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="scheme-popup-image relative min-h-56 overflow-hidden bg-forest-deep md:min-h-full">
          <Image
            src="/images/home/roof-solar-srinagar.jpg"
            alt="Illustrative solar panels on a residential rooftop in Srinagar, India"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/10 to-forest-deep/15" />
          <p className="absolute bottom-6 left-6 rounded-full border border-white/30 bg-forest-deep/45 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-md">
            Illustrative rooftop solar · India
          </p>
        </div>

        <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-bold tracking-[0.18em] text-forest uppercase">
            For eligible households
          </p>
          <h2
            id="scheme-popup-title"
            className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.04em] text-charcoal sm:text-4xl"
          >
            Discover PM Surya Ghar.
          </h2>
          <p
            id="scheme-popup-description"
            className="mt-5 text-sm leading-relaxed text-charcoal/70 sm:text-base"
          >
            Explore the Government of India rooftop solar scheme. Check current
            eligibility and application details on the official portal. DK
            Solar can explain installation steps.
          </p>

          <div className="mt-6 rounded-2xl border border-forest/10 bg-white/75 p-4">
            <p lang="or" className="odia-text text-sm font-medium text-forest">
              ସୂର୍ଯ୍ୟରୁ ଶକ୍ତି, ଘରେ ଆଲୋକ
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-charcoal/60">
              Subsidy assistance depends on current eligibility and scheme
              rules.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="https://pmsuryaghar.gov.in/"
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-forest-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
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
              className="text-sm font-semibold text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-forest"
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
