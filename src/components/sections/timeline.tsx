"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { BriefcaseBusiness, UserRound } from "lucide-react";
import { useRef } from "react";
import { ZorenoLogo } from "@/components/ui/brand-logo";
import { PointerLight } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import type { ExperienceEntry } from "@/types";

const kinds = {
  employment: { label: "Professional employment", icon: BriefcaseBusiness },
  independent: { label: "Independent freelance work", icon: UserRound },
};

/** Employment on one side and independent work on the other, joined by a line that draws as the page scrolls. */
export function Timeline({ entries }: { entries: ExperienceEntry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });
  const lead = useTransform(progress, (value) => `${Math.min(1, Math.max(0, value)) * 100}%`);

  return (
    <ol ref={ref} className="relative mt-16 space-y-6 pl-8 lg:mt-24 lg:space-y-0 lg:pl-0">
      <li aria-hidden role="presentation" className="absolute inset-y-0 left-1 w-px bg-ink/12 lg:left-1/2">
        <motion.div style={{ scaleY: progress }} className="h-full origin-top bg-linear-to-b from-transparent via-gold to-champagne" />
        <motion.span
          style={{ top: lead }}
          className="absolute -left-16 -mt-16 size-32 rounded-full bg-[radial-gradient(closest-side,#fff3d6_2%,rgb(220_197_151/0.5)_6%,rgb(185_154_98/0.14)_30%,transparent)]"
        />
      </li>
      {entries.map(({ id, kind, organisation, role, status, description, focus }, index) => {
        const { label, icon: Icon } = kinds[kind];
        const right = index % 2 === 1;
        const independent = kind === "independent";
        return (
          <motion.li
            key={id}
            data-reveal
            initial={{ opacity: 0, y: 80, rotateX: 14 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.4, ease: easeOut }}
            style={{ transformPerspective: 1400 }}
            className={cn("relative lg:w-[calc(50%-3.5rem)]", right && "lg:-mt-28 lg:ml-auto")}
          >
            <span
              aria-hidden
              className={cn(
                "absolute top-12 h-px w-7 bg-linear-to-r max-lg:-left-7 max-lg:from-gold max-lg:to-transparent lg:w-14",
                right ? "lg:-left-14 lg:from-gold lg:to-transparent" : "lg:-right-14 lg:from-transparent lg:to-gold",
              )}
            />
            <PointerLight
              className={cn(
                "panel spotlight p-7 sm:p-10",
                independent &&
                  "!bg-[radial-gradient(100%_70%_at_80%_0%,rgb(106_72_44/0.5),transparent),linear-gradient(170deg,#1c140e,#0b0908_65%)]",
              )}
            >
              <p className="flex items-center gap-3 text-[0.95rem] text-champagne">
                <Icon className="size-4.5" strokeWidth={1.5} aria-hidden />
                {label}
              </p>
              {independent ? (
                <h3 className="mt-8 inline-block max-w-full rounded-xl bg-paper px-5 py-4">
                  <ZorenoLogo className="w-52 max-w-full" displayWidth={208} />
                </h3>
              ) : (
                <h3 className="mt-8 font-display text-[clamp(2.2rem,1.7rem+1.9vw,3.4rem)]">{organisation}</h3>
              )}
              <p className="mt-6 text-xl">{role}</p>
              <p className="mt-1 text-muted">{status}</p>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">{description}</p>
              <ul className="mt-8 space-y-3">
                {focus.map((item, order) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: easeOut, delay: 0.3 + order * 0.12 }}
                    className="flex items-center gap-4"
                  >
                    <span aria-hidden className="h-px w-8 bg-linear-to-r from-gold to-transparent" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </PointerLight>
          </motion.li>
        );
      })}
    </ol>
  );
}
