"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import type { TechCategory, TechnologyWithIcon } from "@/types";

type Filter = "All" | TechCategory;

const filters: Filter[] = ["All", "Frontend", "Backend", "Database", "Tools & DevOps"];

export function TechBoard({ technologies }: { technologies: TechnologyWithIcon[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeId, setActiveId] = useState(technologies[0].id);
  const visible = technologies.filter(({ category }) => filter === "All" || category === filter);
  const active = visible.find(({ id }) => id === activeId) ?? visible[0];

  return (
    <>
      <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading lines={["Technology Stack"]} enter="settle" />
        <Reveal className="lg:shrink-0">
          {/* One row from tablets up. On phones the width allows three and then two, in rows of near-equal length. */}
          <div
            role="group"
            aria-label="Filter technologies"
            className="glass mx-auto flex w-full max-w-[17.5rem] flex-wrap justify-center gap-1 rounded-[1.8rem] p-1.5 sm:mx-0 sm:w-fit sm:max-w-none sm:flex-nowrap sm:rounded-full"
          >
            {filters.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className={cn(
                  "relative isolate inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-3.5 text-[0.95rem] leading-none transition-colors duration-500 ease-out-expo sm:px-4.5 sm:text-base",
                  filter === value ? "text-void" : "text-muted hover:bg-ink/8 hover:text-ink",
                )}
              >
                {filter === value && (
                  <motion.span
                    layoutId="tech-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-linear-to-b from-white to-[#ddd5c6]"
                    transition={{ type: "spring", stiffness: 260, damping: 32 }}
                  />
                )}
                {value}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* 22 tiles and a showcase of 2 by 4 fill five rows of six exactly. */}
      <Reveal className="mt-14">
        <ul className="grid auto-rows-[7rem] grid-cols-3 gap-2.5 sm:grid-cols-4 md:auto-rows-[8.25rem] md:gap-3 lg:grid-cols-6">
          <li className="col-span-full row-span-2 lg:col-span-2 lg:row-span-4">
            <Showcase tech={active} />
          </li>
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((tech, index) => (
              <motion.li
                key={tech.id}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
                transition={{ duration: 0.9, ease: easeOut, opacity: { duration: 0.5, delay: index * 0.03 } }}
              >
                <button
                  type="button"
                  aria-pressed={tech.id === active.id}
                  onClick={() => setActiveId(tech.id)}
                  onFocus={() => setActiveId(tech.id)}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setActiveId(tech.id)}
                  style={{ "--glow": tech.color } as CSSProperties}
                  className="panel group relative isolate flex size-full flex-col items-center justify-center gap-3 overflow-clip !rounded-[1.1rem]"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-0 -z-10 bg-[radial-gradient(80%_75%_at_50%_115%,var(--glow),transparent)] transition-opacity duration-700",
                      tech.id === active.id ? "opacity-45" : "opacity-0 group-hover:opacity-35",
                    )}
                  />
                  <svg
                    viewBox="0 0 24 24"
                    className="size-8 transition-transform duration-1000 ease-out-expo motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-115 md:size-9"
                    fill={tech.color}
                    aria-hidden
                  >
                    <path d={tech.path} />
                  </svg>
                  <span className="text-[0.88rem] sm:text-[0.95rem]">{tech.name}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Reveal>
    </>
  );
}

/** The technology being pointed at, lit in its own colour above a polished floor. */
function Showcase({ tech }: { tech: TechnologyWithIcon }) {
  return (
    <div aria-live="polite" className="panel relative isolate h-full overflow-clip">
      <div
        aria-hidden
        style={{ "--glow": tech.color } as CSSProperties}
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_38%,var(--glow),transparent)] opacity-25 max-lg:bg-[radial-gradient(35%_90%_at_18%_50%,var(--glow),transparent)]"
      />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tech.id}
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, transition: { duration: 0.14 } }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="flex h-full items-center gap-7 p-6 sm:p-8 lg:flex-col lg:items-stretch lg:justify-between lg:p-9"
        >
          <div className="shrink-0 lg:grid lg:flex-1 lg:place-content-center">
            <TechIcon tech={tech} className="size-20 sm:size-28 lg:size-36" />
            <TechIcon
              tech={tech}
              className="mt-3 hidden size-36 -scale-y-100 opacity-25 blur-[2px] [mask-image:linear-gradient(transparent_55%,#000)] lg:-mb-24 lg:block"
            />
          </div>
          <div className="relative">
            <p className="text-champagne">{tech.category}</p>
            <h3 className="mt-1 font-display text-[clamp(1.9rem,1.5rem+1.6vw,3rem)]">{tech.name}</h3>
            <p className="mt-2 leading-relaxed text-ink/80 lg:min-h-[3.3em]">{tech.usage}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function TechIcon({ tech, className }: { tech: TechnologyWithIcon; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={tech.color} aria-hidden>
      <path d={tech.path} />
    </svg>
  );
}
