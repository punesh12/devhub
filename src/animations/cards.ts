import motion from "@tokens/motion.json";

export const cardHover = {
  rest: { y: 0 },
  hover: {
    y: -4,
    transition: { duration: motion.hoverMs / 1000, ease: "easeOut" },
  },
} as const;
