"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Darkness over a picture that slides away as the opening light crosses it from
 * the left. It lies above the photograph and leaves its colours untouched.
 */
export function LightVeil() {
  return (
    <motion.div
      aria-hidden
      data-veil
      initial={{ x: "0%" }}
      animate={{ x: "66.7%" }}
      transition={{ duration: 2.3, delay: 0.7, ease: [0.45, 0, 0.15, 1] }}
      className="absolute inset-y-0 left-[-200%] w-[300%] bg-[linear-gradient(97deg,transparent_34%,rgb(3_3_3/0.94)_66%)]"
    />
  );
}

/** Fades in once, late in the opening. */
export function Arrive({ delay, children }: { delay: number; children: ReactNode }) {
  return (
    <motion.div data-reveal initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay }}>
      {children}
    </motion.div>
  );
}
