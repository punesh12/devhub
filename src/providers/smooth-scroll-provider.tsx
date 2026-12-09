"use client";

import { useEffect, useSyncExternalStore } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { createLenis } from "@/lib/lenis";
import {
  getLenisServerSnapshot,
  getLenisSnapshot,
  setLenisInstance,
  subscribeLenis,
} from "@/lib/lenis-store";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { SmoothScrollContext } from "@/providers/smooth-scroll-context";

import type { ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export const SmoothScrollProvider = ({
  children,
}: SmoothScrollProviderProps) => {
  const prefersReduced = usePrefersReducedMotion();
  const lenis = useSyncExternalStore(
    subscribeLenis,
    getLenisSnapshot,
    getLenisServerSnapshot,
  );

  useEffect(() => {
    if (prefersReduced) {
      setLenisInstance(null);
      return;
    }

    const instance = createLenis();
    instance.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    setLenisInstance(instance);

    return () => {
      gsap.ticker.remove(ticker);
      instance.destroy();
      setLenisInstance(null);
    };
  }, [prefersReduced]);

  return (
    <SmoothScrollContext.Provider value={lenis}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
