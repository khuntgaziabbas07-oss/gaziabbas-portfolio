"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { easeOut } from "@/lib/motion";

const visible = { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, transition: { duration: 1.5, ease: easeOut } };

/** Swing up out of a mask, slide in from opposite sides, or settle out of the dark. */
const enters = {
  swing: () => ({ hidden: { y: "125%", rotate: 5 }, visible }),
  part: (index: number) => ({ hidden: { x: index % 2 ? "14%" : "-14%", opacity: 0 }, visible }),
  settle: () => ({ hidden: { scale: 1.07, opacity: 0 }, visible: { ...visible, transition: { duration: 2, ease: easeOut } } }),
} satisfies Record<string, (index: number) => Variants>;

export type HeadingEnter = keyof typeof enters;

interface LineRevealProps {
  /** One entry per line. */
  lines: ReactNode[];
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
  enter?: HeadingEnter;
}

/** A headline whose lines arrive one after another. */
export function LineReveal({ lines, as = "h2", className, delay = 0, enter = "swing" }: LineRevealProps) {
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.14, delayChildren: delay }}
    >
      {lines.map((line, index) => (
        // The padding leaves room for descenders and overhanging serifs inside the mask.
        <span key={index} className="-mx-[0.12em] -mb-[0.24em] block overflow-clip px-[0.12em] pb-[0.24em]">
          <motion.span
            data-reveal
            className="block origin-top-left"
            variants={enters[enter](index)}
          >
            {line}{" "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
