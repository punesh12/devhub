import type { Variants } from "framer-motion";

import motion from "@tokens/motion.json";

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motion.revealMs / 1000,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};
