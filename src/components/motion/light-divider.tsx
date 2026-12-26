"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";

type Origin = "centre" | "left" | "right";

const lines: Record<Origin, string> = {
  centre: "bg-linear-to-r from-transparent via-champagne/60 to-transparent",
  left: "origin-left bg-linear-to-r from-champagne/55 via-champagne/12 to-transparent",
  right: "origin-right bg-linear-to-l from-champagne/55 via-champagne/12 to-transparent",
};

/** Parts two sections with a line of light, drawn from its centre or from the side the light arrives on. */
export function LightDivider({ from = "centre" }: { from?: Origin }) {
  return (
    <motion.div
      aria-hidden
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0, margin: "0px 0px -8% 0px" }}
      className="pointer-events-none absolute inset-x-0 top-0 h-px"
    >
      <motion.div
        className={cn("h-px", lines[from])}
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 2, ease: easeOut } } }}
      />
      {from === "centre" && (
        <motion.div
          className="absolute left-1/2 top-0 h-40 w-[min(60rem,90vw)] -translate-x-1/2 bg-[radial-gradient(50%_100%_at_50%_0%,rgb(185_154_98/0.16),transparent)]"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 1.8, delay: 0.5 } } }}
        />
      )}
    </motion.div>
  );
}
