"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageReveal({
  children,
  delay = 0,
  className,
}: ImageRevealProps) {
  return (
    <div
      data-site-gsap-image-reveal=""
      data-site-gsap-delay={delay}
      className={cn("motion-image-reveal overflow-hidden", className)}
    >
      <div
        data-site-gsap-image-content=""
        className="motion-image-reveal-content relative h-full w-full"
      >
        {children}
      </div>
    </div>
  );
}
