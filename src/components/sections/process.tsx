"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { CodeXml, Compass, Rocket, Search } from "lucide-react";
import { useRef, useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/cn";

const icons = [Search, Compass, CodeXml, Rocket];
const last = processSteps.length - 1;

/** Four stages on one line. Scrolling moves it forward; pointing at a stage opens it. */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(0);
  const [pointed, setPointed] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.75"] });
  const active = pointed ?? reached;

  useMotionValueEvent(scrollYProgress, "change", (value) =>
    setReached(Math.min(last, Math.floor(value * processSteps.length))),
  );

  return (
    <section
      id="process"
      className="relative isolate overflow-clip bg-[radial-gradient(80%_70%_at_15%_100%,#1d130d,transparent)]"
    >
      <div className="shell section-space">
        <SectionHeading lines={["From First Conversation", "to Final Release"]} />

        <div ref={ref} className="mt-16 lg:mt-20" onPointerLeave={() => setPointed(null)}>
          <RevealGroup className="flex flex-col gap-3 lg:grid lg:grid-cols-2 xl:flex xl:h-[31rem] xl:flex-row">
            {processSteps.map(({ number, title, description, outcomes }, index) => {
              const Icon = icons[index];
              const current = index === active;
              return (
                <RevealItem
                  key={number}
                  className={cn(
                    "min-w-0 transition-[flex-grow] duration-1000 ease-out-expo xl:basis-0",
                    current ? "xl:grow-[1.7]" : "xl:grow",
                  )}
                >
                  <article
                    onPointerEnter={(event) => event.pointerType === "mouse" && setPointed(index)}
                    className="panel relative isolate flex h-full flex-col justify-between gap-10 overflow-clip p-7"
                  >
                    <div
                      aria-hidden
                      className={cn(
                        "absolute inset-0 -z-10 bg-[radial-gradient(90%_80%_at_20%_0%,rgb(124_86_52/0.55),transparent),linear-gradient(200deg,#1f160f,#0b0908_70%)] transition-opacity duration-1000",
                        !current && "opacity-0",
                      )}
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute -bottom-10 right-3 -z-10 font-serif text-[13rem] leading-none tracking-tighter transition-colors duration-1000",
                        current ? "text-champagne/16" : "text-ink/4",
                      )}
                    >
                      {index + 1}
                    </span>

                    {/* One continuous line runs through all four cards. */}
                    <div className="flex items-center">
                      <span
                        className={cn(
                          "relative z-10 grid size-14 shrink-0 place-items-center rounded-full transition-[background-color,color,box-shadow] duration-700",
                          index <= active
                            ? "bg-champagne text-void shadow-[0_0_50px_-6px_rgb(220_197_151/0.7)]"
                            : "bg-ink/8 text-muted",
                        )}
                      >
                        <Icon className="size-5.5" strokeWidth={1.4} aria-hidden />
                      </span>
                      <span aria-hidden className="relative -mr-7 h-px flex-1 bg-ink/12">
                        <motion.span
                          initial={false}
                          animate={{ scaleX: index < active ? 1 : current ? 0.55 : 0 }}
                          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0 origin-left bg-champagne"
                        />
                      </span>
                    </div>

                    <div className="xl:w-[19rem]">
                      <h3 className="font-display text-[clamp(2rem,1.6rem+1.4vw,3rem)]">{title}</h3>
                      <p
                        className={cn(
                          "mt-4 max-w-md leading-relaxed transition-colors duration-700 xl:min-h-[5em] xl:max-w-44",
                          current ? "text-ink/90" : "text-muted",
                        )}
                      >
                        {description}
                      </p>
                      <ul
                        className={cn(
                          "mt-5 flex flex-wrap content-start gap-x-5 gap-y-1 xl:h-14 text-[0.95rem] transition-opacity duration-700",
                          current ? "text-champagne" : "text-muted xl:opacity-0",
                        )}
                      >
                        {outcomes.map((outcome) => (
                          <li key={outcome}>{outcome}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
