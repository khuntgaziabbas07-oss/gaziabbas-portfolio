"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface RecedeProps {
  children: ReactNode;
  className?: string;
  /** Pixels moved over the first screen of scrolling. Positive values stay behind the page. */
  distance: number;
  /** Final size; above 1 the layer comes closer. */
  scale?: number;
}

/** Separates the layers of the first screen as the page scrolls away. The scroll itself is never held. */
export function Recede({ children, className, distance, scale = 1 }: RecedeProps) {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reducedMotion ? 0 : distance]);
  const size = useTransform(scrollY, [0, 900], [1, reducedMotion ? 1 : scale]);
  return (
    <motion.div style={{ y, scale: size }} className={className}>
      {children}
    </motion.div>
  );
}
