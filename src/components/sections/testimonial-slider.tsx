"use client";

import { motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Hourglass } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import type { Testimonial } from "@/types";

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("");

/** A deck of large cards. Swipe, use the arrows, or choose a person. */
export function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const moveBy = (step: number) => setIndex((current) => (current + step + count) % count);

  const onPanEnd = (_: PointerEvent, { offset, velocity }: PanInfo) => {
    const travel = offset.x + velocity.x * 0.15;
    if (Math.abs(travel) > 60 && Math.abs(offset.x) > Math.abs(offset.y)) moveBy(travel < 0 ? 1 : -1);
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <SectionHeading lines={["In the Words of", "People I Work With"]} enter="part" />
        <div className="flex items-center gap-3">
          <SlideButton label="Previous testimonial" onClick={() => moveBy(-1)} icon={ChevronLeft} />
          <SlideButton label="Next testimonial" onClick={() => moveBy(1)} icon={ChevronRight} />
          <p className="ml-3 font-serif text-xl text-muted" aria-live="polite">
            <span className="sr-only">Testimonial </span>
            <span className="text-ink">{index + 1}</span> of {count}
          </p>
        </div>
      </div>

      {/* Cards share one grid cell, so the section keeps its height. */}
      <Reveal className="mt-20 lg:mt-24">
        <motion.div onPanEnd={onPanEnd} className="grid cursor-grab touch-pan-y active:cursor-grabbing">
          {testimonials.map((testimonial, i) => (
            <Card key={testimonial.name} testimonial={testimonial} depth={(i - index + count) % count} />
          ))}
        </motion.div>
      </Reveal>

      <div className="mt-8 flex flex-wrap gap-2.5">
        {testimonials.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "relative min-h-11 px-2 transition-colors duration-500",
              i === index ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {name}
            {i === index && (
              <motion.span
                layoutId="testimonial-marker"
                transition={{ duration: 0.9, ease: easeOut }}
                className="absolute inset-x-2 bottom-1 h-px bg-champagne"
              />
            )}
          </button>
        ))}
      </div>
    </>
  );
}

/** Depth 0 is the card in front; the others rest behind it, further back and higher. */
function Card({ testimonial, depth }: { testimonial: Testimonial; depth: number }) {
  const { quote, name, role, context, approved } = testimonial;
  const front = depth === 0;
  return (
    <motion.figure
      inert={!front}
      aria-hidden={!front}
      initial={false}
      animate={{
        x: front ? ["9%", "0%"] : "0%",
        y: front ? 0 : -34 * depth,
        scale: front ? 1 : 1 - 0.07 * depth,
        rotate: front ? [2.5, 0] : 0,
      }}
      transition={{ duration: 1.1, ease: easeOut }}
      style={{ zIndex: 10 - depth, originY: 0 }}
      className="panel relative isolate grid overflow-clip p-7 [grid-area:1/1] sm:p-12 lg:grid-cols-[17rem_1fr] lg:gap-16 lg:p-16"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_90%_at_100%_0%,rgb(124_86_52/0.45),transparent)]"
      />
      <svg viewBox="0 0 120 90" className="pointer-events-none absolute right-8 top-8 -z-10 w-32 fill-champagne/12 lg:right-14 lg:top-12 lg:w-64" aria-hidden>
        {[0, 64].map((x) => (
          <path
            key={x}
            transform={`translate(${x} 0)`}
            d="M46 2C18 12 2 34 2 60C2 77 12 88 27 88C41 88 51 78 51 65C51 52 42 43 29 43C26 43 24 43 22 44C25 28 34 15 50 7Z"
          />
        ))}
      </svg>

      <figcaption className="flex items-center gap-5 max-lg:order-last max-lg:mt-10 lg:flex-col lg:items-start lg:justify-between">
        <span
          aria-hidden
          className="grid size-16 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#f1e2c0] to-[#8f7443] font-serif text-2xl text-void lg:size-28 lg:text-[2.6rem]"
        >
          {initials(name)}
        </span>
        <span>
          <span className="block font-serif text-2xl lg:text-[1.7rem]">{name}</span>
          <span className="mt-1 block text-ink/80">{role}</span>
          <span className="mt-1 block text-[0.95rem] text-muted max-sm:hidden">{context}</span>
        </span>
      </figcaption>

      <div className="flex flex-col justify-center lg:min-h-[21rem]">
        {!approved && (
          <p className="mb-8 flex items-center gap-2.5 self-start rounded-full bg-ink/10 px-4 py-2 text-[0.92rem]">
            <Hourglass className="size-4 text-champagne" strokeWidth={1.5} aria-hidden />
            {quote ? "Proposed draft, pending client approval" : "Pending client approval"}
          </p>
        )}
        {quote ? (
          <blockquote className="font-serif text-[clamp(1.3rem,1rem+1.35vw,2.2rem)] leading-[1.4]">{quote}</blockquote>
        ) : (
          <p className="max-w-2xl font-serif text-[clamp(1.7rem,1.1rem+2.2vw,3.2rem)] leading-[1.2]">
            {name.split(" ")[0]}&rsquo;s words will appear here once they have been approved.
          </p>
        )}
      </div>
    </motion.figure>
  );
}

interface SlideButtonProps {
  label: string;
  onClick: () => void;
  icon: typeof ChevronLeft;
}

function SlideButton({ label, onClick, icon: Icon }: SlideButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="glass grid size-13 place-items-center rounded-full transition-colors duration-300 hover:bg-ink hover:text-void"
    >
      <Icon className="size-5" strokeWidth={1.6} aria-hidden />
    </button>
  );
}
