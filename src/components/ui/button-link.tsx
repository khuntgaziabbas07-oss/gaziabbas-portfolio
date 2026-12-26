"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface ButtonLinkProps {
  href: string;
  children: string;
  variant?: "primary" | "glass";
  size?: "default" | "small";
  className?: string;
}

const spring = { stiffness: 220, damping: 18, mass: 0.4 };

/** A pill that leans towards the pointer; its label and arrow roll over on hover. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
}: ButtonLinkProps) {
  const external = href.startsWith("http");
  const reducedMotion = usePrefersReducedMotion();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const small = size === "small";

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.18);
    y.set((event.clientY - box.top - box.height / 2) * 0.28);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ x, y }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group/button inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-medium",
        small ? "h-11 gap-3 pl-5 pr-1.5 text-[0.94rem]" : "h-15 gap-5 pl-7 pr-2",
        variant === "primary"
          ? "bg-linear-to-b from-white to-[#ddd5c6] text-void shadow-[inset_0_-1px_0_rgb(0_0_0/0.15),0_20px_50px_-18px_rgb(220_197_151/0.55)]"
          : "glass text-ink",
        className,
      )}
    >
      <Roll>{children}</Roll>
      <span
        className={cn(
          "relative grid place-items-center overflow-clip rounded-full",
          small ? "size-8" : "size-11",
          variant === "primary" ? "bg-void text-champagne" : "bg-ink/12 text-ink",
        )}
        aria-hidden
      >
        <ArrowUpRight className="size-4 transition-transform duration-700 ease-out-expo motion-safe:group-hover/button:translate-x-8 motion-safe:group-hover/button:-translate-y-8" />
        <ArrowUpRight className="absolute size-4 -translate-x-8 translate-y-8 transition-transform duration-700 ease-out-expo motion-safe:group-hover/button:translate-x-0 motion-safe:group-hover/button:translate-y-0" />
      </span>
    </motion.a>
  );
}

function Roll({ children }: { children: string }) {
  const line = "block transition-transform duration-700 ease-out-expo motion-safe:group-hover/button:-translate-y-full";
  return (
    <span className="relative block overflow-clip leading-[1.5]">
      <span className={line}>{children}</span>
      <span aria-hidden className={cn(line, "absolute left-0 top-full")}>
        {children}
      </span>
    </span>
  );
}
