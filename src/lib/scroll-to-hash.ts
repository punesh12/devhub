import { NAV_ANCHOR_OFFSET } from "@/constants/site";

import type Lenis from "lenis";

export const scrollToHash = (
  hash: string,
  lenis: Lenis | null,
  offset = NAV_ANCHOR_OFFSET,
): void => {
  const id = hash.replace("#", "");
  const target = document.getElementById(id);
  if (!target) {
    return;
  }

  if (lenis) {
    lenis.scrollTo(target, { offset });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: "smooth" });
};
