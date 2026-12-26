import type { Transition, Variants } from "framer-motion";

export const easeOut = [0.16, 1, 0.3, 1] as const;

export const settle: Transition = { duration: 1.15, ease: easeOut };

export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export const riseItem: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: { opacity: 1, y: 0, transition: settle },
};

export const entrances = {
  rise: riseItem,
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.6, ease: easeOut } },
  },
  left: {
    hidden: { opacity: 0, x: -56 },
    visible: { opacity: 1, x: 0, transition: settle },
  },
  right: {
    hidden: { opacity: 0, x: 56 },
    visible: { opacity: 1, x: 0, transition: settle },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: easeOut } },
  },
} satisfies Record<string, Variants>;

export type Entrance = keyof typeof entrances;
