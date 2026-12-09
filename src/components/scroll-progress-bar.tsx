"use client";

import { useScrollProgress } from "@/hooks/use-scroll-progress";

export const ScrollProgressBar = () => {
  const progress = useScrollProgress();

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left bg-primary"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
};
