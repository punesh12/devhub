import Lenis from "lenis";

import motion from "@tokens/motion.json";

export const LENIS_DURATION = motion.lenisDuration;

export const createLenis = (): Lenis =>
  new Lenis({
    duration: LENIS_DURATION,
    easing: (time: number) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
    autoRaf: false,
    anchors: true,
  });
