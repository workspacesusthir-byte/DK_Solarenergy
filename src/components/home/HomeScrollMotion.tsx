"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { registerGsapPlugins } from "@/lib/gsap";

interface HomeScrollMotionProps {
  children: ReactNode;
}

export function HomeScrollMotion({ children }: HomeScrollMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap, ScrollTrigger } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const context = gsap.context(() => {
      media = gsap.matchMedia();

      const addReveals = (distance: number, duration: number, start: string) => {
        gsap.utils
          .toArray<HTMLElement>("[data-home-gsap-reveal]", root)
          .forEach((element, index) => {
            gsap.fromTo(
              element,
              { autoAlpha: 0, y: distance },
              {
                autoAlpha: 1,
                y: 0,
                duration,
                delay: (index % 3) * 0.045,
                ease: "power3.out",
                immediateRender: false,
                clearProps: "transform",
                scrollTrigger: {
                  trigger: element,
                  start,
                  once: true,
                },
              }
            );
          });
      };

      const addImageReveals = (duration: number, start: string) => {
        gsap.utils
          .toArray<HTMLElement>("[data-home-gsap-image-reveal]", root)
          .forEach((element) => {
            gsap.fromTo(
              element,
              {
                clipPath: "inset(5% 0% 5% 0%)",
                scale: 1.03,
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                duration,
                ease: "power3.out",
                immediateRender: false,
                clearProps: "clipPath,transform",
                scrollTrigger: {
                  trigger: element,
                  start,
                  once: true,
                },
              }
            );
          });
      };

      const addParallax = (amount: number, scrub: number) => {
        gsap.utils
          .toArray<HTMLElement>("[data-home-gsap-parallax]", root)
          .forEach((element) => {
            const section = element.closest("section") ?? element;
            gsap.fromTo(
              element,
              { yPercent: amount },
              {
                yPercent: -amount,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "bottom top",
                  scrub,
                },
              }
            );
          });
      };

      media.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        () => {
          addReveals(18, 0.68, "top 90%");
          addImageReveals(0.85, "top 88%");
          addParallax(3, 0.8);
        }
      );
      media.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
        () => {
          addReveals(14, 0.58, "top 93%");
          addImageReveals(0.72, "top 92%");
          addParallax(2.2, 0.5);
        }
      );
    }, root);

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      media?.revert();
      context.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="contents">
      {children}
    </div>
  );
}
