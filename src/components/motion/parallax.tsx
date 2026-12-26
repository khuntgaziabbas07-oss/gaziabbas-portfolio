"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { createContext, useContext, useRef, type PointerEvent, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Pixels travelled while the element crosses the screen. */
  distance?: number;
}

/** Moves its content at a slightly different speed from the page. */
export function Parallax({ children, className, distance = 60 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const travel = reducedMotion ? 0 : distance;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [travel, -travel]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface Pointer {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

const PointerContext = createContext<Pointer | null>(null);

/** Tracks the mouse across its area, from -1 to 1, for the layers inside it. */
export function PointerStage({ children, className }: Omit<ParallaxProps, "distance">) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 20 });
  const y = useSpring(rawY, { stiffness: 60, damping: 20 });
  const reducedMotion = usePrefersReducedMotion();

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - box.left) / box.width) * 2 - 1);
    rawY.set(((event.clientY - box.top) / box.height) * 2 - 1);
  };
  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <PointerContext value={{ x, y }}>
      <div className={className} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        {children}
      </div>
    </PointerContext>
  );
}

/** A layer inside PointerStage. Larger depths move further; negative ones move away. */
export function PointerLayer({
  children,
  className,
  depth = 10,
}: Omit<ParallaxProps, "distance"> & { depth?: number }) {
  const still = useMotionValue(0);
  const pointer = useContext(PointerContext);
  const x = useTransform(pointer?.x ?? still, (value) => value * depth);
  const y = useTransform(pointer?.y ?? still, (value) => value * depth);

  return (
    <motion.div className={className} style={{ x, y }}>
      {children}
    </motion.div>
  );
}
