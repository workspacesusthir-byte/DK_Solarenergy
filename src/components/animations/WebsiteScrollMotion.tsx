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

    const { gsap } = registerGsapPlugins();
    let media: ReturnType<typeof gsap.matchMedia> | undefined;

    const context = gsap.context(() => {
      media = gsap.matchMedia();

      const addReveals = (distance: number, duration: number) => {
        gsap.utils
          .toArray<HTMLElement>("[data-site-gsap-reveal]", root)
          .forEach((element) => {
            const configuredY = Number(element.dataset.siteGsapY);
            const configuredDelay = Number(element.dataset.siteGsapDelay);

            gsap.fromTo(
              element,
              {
                autoAlpha: 0,
                y: Number.isFinite(configuredY) ? configuredY : distance,
              },
              {
                autoAlpha: 1,
                y: 0,
                duration,
                delay: Number.isFinite(configuredDelay) ? configuredDelay : 0,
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

      const addImageReveals = (duration: number) => {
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
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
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
                  scrollTrigger: {
                    trigger: element,
                    start: "top 88%",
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
          addReveals(18, 0.68);
          addImageReveals(0.75);
        }
      );
      media.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
        () => {
          addReveals(12, 0.55);
          addImageReveals(0.7);
        }
      );
    }, root);

    return () => {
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
