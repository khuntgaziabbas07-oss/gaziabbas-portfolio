"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  /** How far the picture moves inside its frame, as a percentage of its height. */
  drift?: number;
}

/** Opens like a shutter, then lets the picture drift inside its frame on scroll. */
export function ImageReveal({ children, className, drift = 6 }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const travel = reducedMotion ? 0 : drift;
  const y = useTransform(scrollYProgress, [0, 1], [`-${travel}%`, `${travel}%`]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={cn("relative overflow-clip", className)}
    >
      <motion.div
        data-reveal
        className="absolute inset-0"
        variants={{
          hidden: { clipPath: reducedMotion ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", opacity: 0 },
          visible: {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            transition: { duration: 1.5, ease: easeOut, opacity: { duration: 0.4 } },
          },
        }}
      >
        <motion.div style={{ y, inset: `-${drift}% 0` }} className="absolute">
          <motion.div
            className="absolute inset-0"
            variants={{
              hidden: { scale: reducedMotion ? 1 : 1.18 },
              visible: { scale: 1, transition: { duration: 2.2, ease: easeOut } },
            }}
          >
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
