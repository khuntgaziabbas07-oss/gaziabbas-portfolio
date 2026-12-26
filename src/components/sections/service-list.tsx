"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import type { Service } from "@/types";

export function ServiceList({ services }: { services: Service[] }) {
  const [openId, setOpenId] = useState<string | null>(services[0].id);

  return (
    <ul className="border-b border-line">
      {services.map(({ id, title, description, includes }) => {
        const open = id === openId;
        return (
          <li key={id} className="relative border-t border-line">
            <motion.span
              aria-hidden
              className="absolute inset-x-0 -top-px h-px origin-left bg-electric"
              initial={false}
              animate={{ scaleX: open ? 1 : 0 }}
              transition={{ duration: 0.8, ease: easeOut }}
            />
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`service-${id}`}
                onClick={() => setOpenId(open ? null : id)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(1.3rem,3.3vw,2.9rem)] transition-colors duration-300 md:py-8",
                  open ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                <span className="transition-transform duration-500 ease-out-expo motion-safe:group-hover:translate-x-3">
                  {title}
                </span>
                <Plus
                  aria-hidden
                  className={cn(
                    "size-7 shrink-0 transition-transform duration-500 ease-out-expo",
                    open && "rotate-45 text-electric",
                  )}
                />
              </button>
            </h3>
            <motion.div
              id={`service-${id}`}
              inert={!open}
              initial={false}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="overflow-hidden"
            >
              <div className="grid gap-6 pb-10 md:grid-cols-2 md:gap-14">
                <p className="max-w-prose text-lg leading-relaxed text-ink/80">{description}</p>
                <ul className="space-y-2 text-lg md:justify-self-end md:text-right">
                  {includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </li>
        );
      })}
    </ul>
  );
}
