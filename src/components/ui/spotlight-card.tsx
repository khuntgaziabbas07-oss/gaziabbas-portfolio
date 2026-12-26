"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PointerLightProps {
  children: ReactNode;
  className?: string;
}

/** Exposes the pointer position to CSS as --mx and --my. */
export function PointerLight({ children, className }: PointerLightProps) {
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  };
  return (
    <div onPointerMove={onPointerMove} className={className}>
      {children}
    </div>
  );
}

/** A charcoal panel lit from wherever the pointer is. */
export function SpotlightCard({ children, className }: PointerLightProps) {
  return (
    <div className="group h-full">
      <PointerLight className={cn("panel spotlight h-full", className)}>{children}</PointerLight>
    </div>
  );
}
