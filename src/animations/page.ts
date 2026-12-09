import motion from "@tokens/motion.json";

export const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: motion.pageMs / 1000, ease: "easeOut" },
} as const;
