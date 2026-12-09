"use client";

import { useEffect, useState } from "react";

import { NAV_SOLID_SCROLL_PX } from "@/constants/site";
import { useLenis } from "@/hooks/use-lenis";

export const useIsScrolled = (threshold = NAV_SOLID_SCROLL_PX): boolean => {
  const lenis = useLenis();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = lenis?.scroll ?? window.scrollY;
      setIsScrolled(y > threshold);
    };

    update();

    if (lenis) {
      lenis.on("scroll", update);
      return () => {
        lenis.off("scroll", update);
      };
    }

    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
    };
  }, [lenis, threshold]);

  return isScrolled;
};
