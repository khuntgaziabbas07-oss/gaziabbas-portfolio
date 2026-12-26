"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { easeOut } from "@/lib/motion";

/** Strokes draw themselves when first seen, and again when their card is hovered. */
const stroke = (order: number): Variants => ({
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.8, ease: easeOut, delay: 0.15 + order * 0.12, opacity: { duration: 0.2, delay: 0.15 + order * 0.12 } },
  },
  hover: { pathLength: [0, 1], opacity: 1, transition: { duration: 1.4, ease: easeOut, delay: order * 0.06 } },
});

/** Moves a part while its card is hovered. */
const shift = (hover: { x?: number; y?: number; rotate?: number }): Variants => ({
  hidden: { x: 0, y: 0, rotate: 0 },
  visible: { x: 0, y: 0, rotate: 0, transition: { duration: 0.9, ease: easeOut } },
  hover: { ...hover, transition: { duration: 0.9, ease: easeOut } },
});

const Line = ({ d, order = 0, gold = false }: { d: string; order?: number; gold?: boolean }) => (
  <motion.path d={d} variants={stroke(order)} stroke={gold ? "#dcc597" : "currentColor"} />
);

const art: Record<string, ReactNode> = {
  // Three layers of one system, which lift apart.
  "full-stack": (
    <>
      <motion.g variants={shift({ y: 9 })}>
        <Line order={2} d="M30 111 120 146 210 111" />
        <Line order={2} d="M30 103 120 138 210 103 120 68Z" />
      </motion.g>
      <Line order={1} d="M30 78 120 113 210 78 120 43Z" />
      <motion.g variants={shift({ y: -11 })}>
        <Line gold d="M30 53 120 88 210 53 120 18Z" />
        <Line gold order={1} d="M75 53 120 70 165 53 120 36Z" />
      </motion.g>
    </>
  ),
  // A window assembled from components.
  frontend: (
    <>
      <Line d="M34 20H206a8 8 0 0 1 8 8V132a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8Z" />
      <Line order={1} d="M26 44H214M40 32h.1M50 32h.1M60 32h.1" />
      <motion.g variants={shift({ y: -5 })}>
        <Line gold order={2} d="M42 58h70v66H42zM42 104l22-20 18 14 12-10 18 16" />
      </motion.g>
      <motion.g variants={shift({ x: 5 })}>
        <Line order={3} d="M128 58h70v26h-70zM128 98h70M128 110h48M128 122h60" />
      </motion.g>
    </>
  ),
  // Services meeting at one well-kept junction.
  backend: (
    <>
      <Line order={1} d="M102 80H58M138 80h44M110 65 82 36M130 65l28-29M110 95l-28 29M130 95l28 29" />
      <Line gold d="M120 58l19 11v22l-19 11-19-11V69Z" />
      <Line order={2} d="M34 68h24v24H34zM182 68h24v24h-24zM62 16h24v24H62zM154 16h24v24h-24zM62 120h24v24H62zM154 120h24v24h-24z" />
    </>
  ),
  // The curve a designer draws, with its handles.
  "ui-ux": (
    <>
      <Line order={1} d="M34 128h72M206 32h-72" />
      <Line gold order={2} d="M34 128C106 128 134 32 206 32" />
      <motion.g variants={shift({ x: 14 })}>
        <Line d="M106 123a5 5 0 1 0 .1 0Z" />
      </motion.g>
      <motion.g variants={shift({ x: -14 })}>
        <Line d="M134 27a5 5 0 1 0 .1 0Z" />
      </motion.g>
      <Line order={3} d="M28 122h12v12H28zM200 26h12v12h-12z" />
    </>
  ),
  // A business with its lights on.
  business: (
    <>
      <Line d="M18 142H222" />
      <Line order={1} d="M88 142V22h64v120" />
      <Line order={2} d="M36 142V70h52M152 58h52v84" />
      <Line gold order={3} d="M106 44h10v12h-10zM124 44h10v12h-10zM106 70h10v12h-10zM124 70h10v12h-10zM112 142v-32h16v32" />
      <Line order={3} d="M52 86h8v10h-8zM66 86h8v10h-8zM52 110h8v10h-8zM66 110h8v10h-8zM170 76h16M170 90h16M170 104h16M170 118h16" />
    </>
  ),
  // A dial that swings into its best range.
  performance: (
    <>
      <Line d="M36 132A84 84 0 0 1 204 132" />
      <Line order={1} d="M52 132h10M71 83l7 7M120 63v10M169 83l-7 7M188 132h-10" />
      <Line gold order={2} d="M160 58A84 84 0 0 1 204 132" />
      <motion.g variants={shift({ rotate: 34 })} style={{ transformBox: "view-box", transformOrigin: "50% 82.5%" }}>
        <Line gold order={3} d="M120 132 138 78" />
      </motion.g>
      <Line order={2} d="M120 125a7 7 0 1 0 .1 0Z" />
    </>
  ),
};

/** Follows the hidden, visible and hover states of the nearest motion parent. */
export function ServiceArt({ id, className }: { id: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      overflow="visible"
      aria-hidden
    >
      {art[id]}
    </svg>
  );
}
