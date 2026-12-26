"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOut } from "@/lib/motion";

/** A laptop whose lid opens the first time it is seen. */
export function LaptopMockup({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.4 }}
      className="mx-auto w-full max-w-[44rem] [perspective:1600px]"
    >
      <motion.div
        variants={{ closed: { rotateX: -62 }, open: { rotateX: 0 } }}
        transition={{ duration: 1.6, ease: easeOut }}
        className="mx-[7%] origin-bottom rounded-t-[1.4rem] border border-b-0 border-[#5b4d36] bg-[#0b0a08] p-[2.2%] pb-[2.6%] shadow-[0_0_120px_-10px_rgb(217_173_91/0.4)]"
      >
        <div className="aspect-[16/10] overflow-clip rounded-lg bg-paper">{children}</div>
      </motion.div>
      <div className="relative h-[clamp(0.7rem,1.6cqi,1.1rem)] rounded-b-[1.2rem] bg-linear-to-b from-[#c9b48a] via-[#5d4f38] to-[#1a160f]">
        <div className="mx-auto h-1/2 w-[16%] rounded-b-lg bg-[#2b2418]" />
      </div>
      <div aria-hidden className="mx-auto h-8 w-[86%] bg-[radial-gradient(closest-side,rgb(217_173_91/0.35),transparent)]" />
    </motion.div>
  );
}
