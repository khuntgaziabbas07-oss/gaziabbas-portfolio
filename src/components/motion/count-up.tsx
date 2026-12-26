"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { easeOut } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** Counts up the first time it is seen. The final figure is what the server sends. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || !seen || reducedMotion) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: easeOut,
      onUpdate: (current) => {
        element.textContent = String(Math.round(current));
      },
    });
    return () => {
      controls.stop();
      element.textContent = String(value);
    };
  }, [seen, value, reducedMotion]);

  return <span ref={ref}>{value}</span>;
}
