"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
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
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={cn("motion-image-reveal overflow-hidden", className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(4% 0% 0% 0% round 1.5rem)", opacity: 0.78 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.5rem)", opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn("motion-image-reveal overflow-hidden", className)}
    >
      <motion.div
        initial={{ scale: 1.035 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="motion-image-reveal-content relative h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
