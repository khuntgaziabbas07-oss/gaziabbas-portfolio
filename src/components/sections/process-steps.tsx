"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import type { ProcessStep } from "@/types";

export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = steps[index];

  const onKeyDown = (event: KeyboardEvent) => {
    const last = steps.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Development process" onKeyDown={onKeyDown} className="relative grid grid-cols-4">
        <span aria-hidden className="absolute inset-x-0 top-[5px] h-0.5 bg-line-strong" />
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-[5px] h-0.5 origin-left bg-electric"
          initial={false}
          animate={{ scaleX: (index + 0.5) / steps.length }}
          transition={{ duration: 0.8, ease: easeOut }}
        />
        {steps.map(({ number, title }, i) => (
          <button
            key={number}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            type="button"
            role="tab"
            id={`process-tab-${number}`}
            aria-selected={i === index}
            aria-controls="process-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className={cn(
              "relative pb-3 text-center transition-colors duration-300 hover:text-ink md:text-xl",
              i === index ? "font-semibold text-ink" : "text-muted",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "mx-auto mb-5 block size-3 rotate-45 ring-4 ring-void transition-all duration-500",
                i <= index ? "bg-electric" : "bg-[#465260]",
                i === index && "scale-150 bg-cyan",
              )}
            />
            {title}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="process-panel"
        aria-labelledby={`process-tab-${step.number}`}
        tabIndex={0}
        className="mt-8 min-h-[27rem] rounded-ui bg-slate p-7 sm:min-h-[22rem] md:mt-10 md:min-h-80 md:p-12"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-14 lg:gap-20"
          >
            <p aria-hidden className="font-display text-7xl text-electric md:text-[10rem] md:!leading-[0.8]">
              {step.number}
            </p>
            <div>
              <h3 className="font-display text-3xl md:text-5xl">{step.title}</h3>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink/85">
                {step.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-cyan">
                {step.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
