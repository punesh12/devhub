"use client";

import { useEffect, useState } from "react";

import { useLenis } from "@/hooks/use-lenis";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface ParallaxOptions {
  speed?: number;
}

export const useParallax = ({ speed = 0.12 }: ParallaxOptions = {}): number => {
  const lenis = useLenis();
  const prefersReduced = usePrefersReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!lenis || prefersReduced) {
      return;
    }

    const onScroll = () => {
      setOffset(lenis.scroll * speed);
    };

    lenis.on("scroll", onScroll);
    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis, prefersReduced, speed]);

  return prefersReduced ? 0 : offset;
};
