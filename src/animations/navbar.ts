import motion from "@tokens/motion.json";

export const mobileNavMotion = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: motion.hoverMs / 1000, ease: "easeOut" },
} as const;
