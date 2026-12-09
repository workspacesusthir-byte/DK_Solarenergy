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

    const { gsap } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const context = gsap.context(() => {
      media = gsap.matchMedia();

      const addReveals = (distance: number, duration: number) => {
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
                delay: (index % 3) * 0.05,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: {
                  trigger: element,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          });
      };

      const addImageReveals = () => {
        gsap.utils
          .toArray<HTMLElement>("[data-home-gsap-image-reveal]", root)
          .forEach((element) => {
            gsap.fromTo(
              element,
              {
                clipPath: "inset(5% 0% 5% 0%)",
                scale: 1.025,
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                duration: 0.85,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });
      };

      const addParallax = () => {
        gsap.utils
          .toArray<HTMLElement>("[data-home-gsap-parallax]", root)
          .forEach((element) => {
            const section = element.closest("section") ?? element;
            gsap.fromTo(
              element,
              { yPercent: 3 },
              {
                yPercent: -3,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          });
      };

      media.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        () => {
          addReveals(18, 0.68);
          addImageReveals();
          addParallax();
        }
      );
      media.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
        () => {
          addReveals(12, 0.55);
          addImageReveals();
        }
      );
    }, root);

    return () => {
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
