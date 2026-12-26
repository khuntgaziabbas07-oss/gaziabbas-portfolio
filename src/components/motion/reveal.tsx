"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { entrances, staggerParent, type Entrance } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  from?: Entrance;
  /** For content at the foot of the first screen, which must not wait for a scroll. */
  onLoad?: boolean;
}

const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Brings its content into place the first time it is seen. */
export function Reveal({ children, className, from = "rise", onLoad = false }: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <motion.div
      data-reveal
      className={className}
      variants={entrances[reducedMotion ? "fade" : from]}
      initial="hidden"
      {...(onLoad ? { animate: "visible", transition: { delay: 0.2 } } : { whileInView: "visible", viewport })}
    >
      {children}
    </motion.div>
  );
}

/** Reveals each RevealItem inside it in sequence. */
export function RevealGroup({ children, className }: Pick<RevealProps, "children" | "className">) {
  return (
    <motion.div
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className, from = "rise" }: Omit<RevealProps, "onLoad">) {
  return (
    <motion.div data-reveal className={className} variants={entrances[from]}>
      {children}
    </motion.div>
  );
}
