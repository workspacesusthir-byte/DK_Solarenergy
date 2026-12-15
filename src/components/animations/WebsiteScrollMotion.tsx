"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { registerGsapPlugins } from "@/lib/gsap";

interface WebsiteScrollMotionProps {
  children: ReactNode;
}

export function WebsiteScrollMotion({ children }: WebsiteScrollMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap, ScrollTrigger } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const context = gsap.context(() => {
      media = gsap.matchMedia();

      const addReveals = (distance: number, duration: number, start: string) => {
        gsap.utils
          .toArray<HTMLElement>("[data-site-gsap-reveal]", root)
          .forEach((element) => {
            const configuredY = Number(element.dataset.siteGsapY);
            const configuredDelay = Number(element.dataset.siteGsapDelay);

            gsap.fromTo(
              element,
              {
                autoAlpha: 0,
                y: Number.isFinite(configuredY)
                  ? Math.min(configuredY, distance)
                  : distance,
              },
              {
                autoAlpha: 1,
                y: 0,
                duration,
                delay: Number.isFinite(configuredDelay) ? configuredDelay : 0,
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
          .toArray<HTMLElement>("[data-site-gsap-image-reveal]", root)
          .forEach((element) => {
            const content = element.querySelector<HTMLElement>(
              "[data-site-gsap-image-content]"
            );
            const configuredDelay = Number(element.dataset.siteGsapDelay);
            const delay = Number.isFinite(configuredDelay)
              ? configuredDelay
              : 0;

            gsap.fromTo(
              element,
              {
                clipPath: "inset(4% 0% 0% 0% round 1.5rem)",
                opacity: 0.78,
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
                opacity: 1,
                duration,
                delay,
                ease: "power3.out",
                immediateRender: false,
                clearProps: "clipPath",
                scrollTrigger: {
                  trigger: element,
                  start,
                  once: true,
                },
              }
            );

            if (content) {
              gsap.fromTo(
                content,
                { scale: 1.035 },
                {
                  scale: 1,
                  duration: duration + 0.1,
                  delay,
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
            }
          });
      };

      media.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        () => {
          addReveals(20, 0.68, "top 90%");
          addImageReveals(0.75, "top 88%");
        }
      );
      media.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
        () => {
          addReveals(14, 0.56, "top 94%");
          addImageReveals(0.68, "top 92%");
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
  }, [pathname]);

  return (
    <div ref={rootRef} className="contents">
      {children}
    </div>
  );
}
