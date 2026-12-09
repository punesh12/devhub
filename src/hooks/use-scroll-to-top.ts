"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { useLenis } from "@/hooks/use-lenis";
import { scrollToHash } from "@/lib/scroll-to-hash";

export const useScrollToTop = () => {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const timeout = window.setTimeout(() => {
        scrollToHash(hash, lenis);
      }, 50);
      return () => window.clearTimeout(timeout);
    }

    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);
};
