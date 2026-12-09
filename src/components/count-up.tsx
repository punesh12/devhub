"use client";

import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface CountUpProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

export const CountUp = ({ value, suffix = "", decimals = 0 }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (prefersReduced) {
      node.textContent = `${value.toFixed(decimals)}${suffix}`;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }
        observer.disconnect();
        animateCount(node, value, suffix, decimals);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, suffix, decimals, prefersReduced]);

  return (
    <span ref={ref} className="font-sans text-2xl font-extrabold tabular-nums sm:text-3xl">
      0{suffix}
    </span>
  );
};

const animateCount = (
  node: HTMLSpanElement,
  value: number,
  suffix: string,
  decimals: number,
) => {
  const started = performance.now();
  const duration = 900;

  const tick = (now: number) => {
    const progress = Math.min(1, (now - started) / duration);
    const current = value * easeOut(progress);
    node.textContent = `${current.toFixed(decimals)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

const easeOut = (time: number): number => 1 - Math.pow(1 - time, 3);
