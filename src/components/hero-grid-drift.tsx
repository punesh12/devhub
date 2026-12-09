"use client";

import { useEffect, useRef } from "react";

import gsap from "gsap";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export const HeroGridDrift = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = gridRef.current;
    if (!node || prefersReduced) {
      return;
    }

    const tween = gsap.to(node, {
      backgroundPosition: "64px 32px",
      duration: 28,
      repeat: -1,
      ease: "none",
    });

    return () => {
      tween.kill();
    };
  }, [prefersReduced]);

  return (
    <div
      ref={gridRef}
      className="technical-grid pointer-events-none absolute inset-0 opacity-40"
      aria-hidden="true"
    />
  );
};
