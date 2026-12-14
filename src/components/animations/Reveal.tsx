"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
}: RevealProps) {
  return (
    <div
      data-site-gsap-reveal=""
      data-site-gsap-delay={delay}
      data-site-gsap-y={y}
      className={cn("motion-reveal", className)}
    >
      {children}
    </div>
  );
}
