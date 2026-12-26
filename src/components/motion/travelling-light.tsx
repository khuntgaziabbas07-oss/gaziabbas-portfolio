"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface Stop {
  id: string;
  /** Centre of the light, in percent of the screen. */
  x: number;
  y: number;
  scale: number;
  /** 0 where a section brings its own light: the silk, a project's colour, the college at night. */
  strength: number;
}

/** Where the light rests while each section is in the middle of the screen. */
const path: Stop[] = [
  { id: "home", x: 78, y: 40, scale: 0.9, strength: 0 },
  { id: "about", x: 14, y: 46, scale: 1, strength: 1 },
  { id: "projects", x: 34, y: 50, scale: 1.2, strength: 0.25 },
  { id: "services", x: 86, y: 34, scale: 1, strength: 0.95 },
  { id: "process", x: 22, y: 74, scale: 1.1, strength: 0.9 },
  { id: "experience", x: 50, y: 56, scale: 0.7, strength: 0.85 },
  { id: "zoreno", x: 50, y: 40, scale: 1.3, strength: 0 },
  { id: "stack", x: 20, y: 44, scale: 0.9, strength: 0.8 },
  { id: "education", x: 70, y: 50, scale: 1.1, strength: 0 },
  { id: "testimonials", x: 84, y: 40, scale: 1, strength: 0.9 },
  { id: "contact", x: 30, y: 76, scale: 1.2, strength: 0.7 },
];

const soft = { stiffness: 38, damping: 20, mass: 0.9 };

/**
 * One warm light that follows the reader down the page. It sits behind every
 * section and only ever moves, scales and fades, so it costs no repainting.
 * For visitors who prefer reduced motion it stays in one place.
 */
export function TravellingLight() {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const stops = useRef<(Stop & { at: number })[]>([]);
  const target = {
    x: useMotionValue(0),
    y: useMotionValue(0),
    scale: useMotionValue(1),
    opacity: useMotionValue(0),
  };
  const x = useSpring(target.x, soft);
  const y = useSpring(target.y, soft);
  const scale = useSpring(target.scale, soft);
  const opacity = useSpring(target.opacity, soft);
  const { x: toX, y: toY, scale: toScale, opacity: toOpacity } = target;

  const place = useCallback(
    (scroll: number) => {
      const list = stops.current;
      if (list.length === 0) return;
      const next = list.findIndex(({ at }) => at > scroll);
      const b = list[next === -1 ? list.length - 1 : next];
      const a = next > 0 ? list[next - 1] : b;
      const part = a === b ? 0 : (scroll - a.at) / (b.at - a.at);
      const ease = part * part * (3 - 2 * part);
      const mix = (from: number, to: number) => from + (to - from) * ease;
      toX.set((mix(a.x, b.x) / 100) * window.innerWidth);
      toY.set((mix(a.y, b.y) / 100) * window.innerHeight);
      toScale.set(mix(a.scale, b.scale));
      toOpacity.set(mix(a.strength, b.strength));
    },
    [toX, toY, toScale, toOpacity],
  );

  useEffect(() => {
    if (reducedMotion) return;
    // Sections change height with the screen and as images load, so measure again whenever the page does.
    const measure = () => {
      stops.current = path.flatMap((stop) => {
        const box = document.getElementById(stop.id)?.getBoundingClientRect();
        return box ? { ...stop, at: box.top + window.scrollY + (box.height - window.innerHeight) / 2 } : [];
      });
      place(window.scrollY);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [reducedMotion, place]);

  useMotionValueEvent(scrollY, "change", (value) => {
    if (!reducedMotion) place(value);
  });

  const light =
    "size-[130vmax] rounded-full bg-[radial-gradient(closest-side,rgb(128_90_54/0.3),rgb(74_50_32/0.17)_38%,rgb(35_24_16/0.08)_66%,transparent)]";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-clip">
      {reducedMotion ? (
        <div className={`absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 opacity-60 ${light}`} />
      ) : (
        <motion.div style={{ x, y, scale, opacity }} className={`absolute -left-[65vmax] -top-[65vmax] ${light}`} />
      )}
    </div>
  );
}
