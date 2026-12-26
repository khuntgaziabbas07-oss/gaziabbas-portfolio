"use client";

import { motion } from "framer-motion";
import { PointerLight } from "@/components/ui/spotlight-card";
import { ServiceArt } from "@/components/ui/service-art";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import type { Service } from "@/types";

/** Wide and narrow cards change sides on every row. */
const wide = [true, false, false, true, true, false];

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
      {services.map(({ id, title, description, includes }, index) => (
        <motion.article
          key={id}
          data-reveal
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          variants={{
            hidden: { opacity: 0, y: 70 },
            visible: { opacity: 1, y: 0, transition: { duration: 1.3, ease: easeOut, delay: (index % 2) * 0.12 } },
            hover: { opacity: 1, y: -6, transition: { duration: 0.8, ease: easeOut } },
          }}
          className={wide[index] ? "lg:col-span-7" : "lg:col-span-5"}
        >
          <PointerLight
            className={cn(
              "panel spotlight flex h-full flex-col justify-between gap-10 p-7 sm:p-9 lg:min-h-[25rem] lg:p-10",
              wide[index] &&
                "lg:!bg-[radial-gradient(70%_90%_at_85%_20%,rgb(106_72_44/0.45),transparent),linear-gradient(160deg,#18140f,#0a0909_60%)]",
            )}
          >
            <ServiceArt
              id={id}
              className={cn("w-full text-ink/45", wide[index] ? "max-w-[21rem] lg:self-end" : "max-w-[15rem]")}
            />
            <div className={cn(wide[index] && "lg:max-w-[30rem]")}>
              <h3 className="font-display text-[clamp(1.75rem,1.4rem+1.1vw,2.5rem)]">{title}</h3>
              <p className="mt-4 leading-relaxed text-ink/75">{description}</p>
              <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1 text-[0.95rem] text-champagne">
                {includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </PointerLight>
        </motion.article>
      ))}
    </div>
  );
}
