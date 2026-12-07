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
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-home-gsap-reveal]", root)
          .forEach((element) => {
            gsap.fromTo(
              element,
              { autoAlpha: 0, y: 34, clipPath: "inset(0 0 12% 0)" },
              {
                autoAlpha: 1,
                y: 0,
                clipPath: "inset(0 0 0% 0)",
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });

        gsap.utils
          .toArray<HTMLElement>("[data-home-gsap-parallax]", root)
          .forEach((element) => {
            const section = element.closest("section") ?? element;
            gsap.fromTo(
              element,
              { yPercent: 7 },
              {
                yPercent: -7,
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
      });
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
