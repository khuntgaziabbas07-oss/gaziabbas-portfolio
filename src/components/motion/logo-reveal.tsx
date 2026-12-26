"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ZorenoLogo } from "@/components/ui/brand-logo";
import { easeOut } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** The original logo on a lit slab that tilts upright as it scrolls into place. */
export function LogoReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 0 : 38, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 1 : 0.86, 1]);

  return (
    <div ref={ref} className="relative">
      {/* Light the slab throws onto the silk beneath it. */}
      <div
        aria-hidden
        className="absolute inset-x-[4%] -bottom-24 h-48 rounded-[50%] bg-[radial-gradient(closest-side,rgb(243_226_190/0.3),transparent)]"
      />
      <motion.div
        style={{ rotateX, scale, transformPerspective: 1500 }}
        className="relative grid aspect-[4/3] place-items-center overflow-clip rounded-3xl bg-[radial-gradient(90%_130%_at_30%_0%,#fff,#f6f2ea_50%,#d9cfbf)] shadow-[inset_0_2px_0_#fff,0_80px_120px_-40px_#000] sm:aspect-[21/9] sm:rounded-[2.5rem]"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="w-[80%] sm:w-[62%]"
        >
          <motion.div
            data-reveal
            variants={{
              hidden: { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 },
              visible: {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                transition: { duration: 2, ease: easeOut, delay: 0.2, opacity: { duration: 0.2, delay: 0.2 } },
              },
            }}
          >
            <ZorenoLogo displayWidth={760} />
          </motion.div>
        </motion.div>
        {/* A single pass of light across the surface. */}
        <motion.div
          aria-hidden
          initial={{ x: "-160%" }}
          whileInView={{ x: "420%" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 2.6, ease: "easeInOut", delay: 0.7 }}
          className="absolute inset-y-0 left-0 w-1/4 -skew-x-20 bg-linear-to-r from-transparent via-white/80 to-transparent motion-reduce:hidden"
        />
      </motion.div>
    </div>
  );
}
