import type { MotionProps } from "framer-motion";

import motion from "@tokens/motion.json";

const DURATION = motion.revealMs / 1000;

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION, ease: [0.16, 1, 0.3, 1] },
  },
} as const;

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: motion.pageMs / 1000, ease: "easeOut" },
  },
} as const;

export const fadeMotion = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.2 },
} satisfies Pick<MotionProps, "initial" | "whileInView" | "viewport">;
