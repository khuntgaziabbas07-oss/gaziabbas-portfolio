"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { EngravedPlanet } from "@/components/motion/engraved-planet";
import { portrait } from "@/data/site";
import { easeOut } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** The engraved planet, which doubles as the backdrop for a real portrait. */
export function HeroStage() {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reducedMotion ? 0 : 150]);

  return (
    <motion.div
      style={{ y }}
      className="pointer-events-none relative order-last -mb-[34vw] -mt-[14vw] ml-[2vw] w-[118vw] self-start sm:-mt-[24vw] lg:absolute lg:right-[-7vw] lg:top-1/2 lg:order-none lg:m-0 lg:w-[min(68vw,68rem)] lg:self-auto"
    >
      <motion.div
        className="relative aspect-square lg:-translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, ease: easeOut }}
      >
        <EngravedPlanet className="size-full" />
        {portrait && (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 90vw"
            className="object-contain object-bottom p-[14%] pb-[17%]"
          />
        )}
      </motion.div>
    </motion.div>
  );
}
