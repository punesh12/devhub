"use client";

import { useEffect, useState } from "react";

import { useLenis } from "@/hooks/use-lenis";

export const useScrollProgress = (): number => {
  const lenis = useLenis();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!lenis) {
      return;
    }

    const onScroll = () => {
      setProgress(lenis.progress);
    };

    lenis.on("scroll", onScroll);
    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  return progress;
};
