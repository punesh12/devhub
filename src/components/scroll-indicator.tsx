"use client";

import { useLenis } from "@/hooks/use-lenis";
import { scrollToHash } from "@/lib/scroll-to-hash";

const NEXT_SECTION = "#floor";

export const ScrollIndicator = () => {
  const lenis = useLenis();

  return (
    <a
      href={NEXT_SECTION}
      className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-3 text-on-surface-muted transition-colors duration-200 ease-out hover:text-primary"
      aria-label="Scroll to the engineering floor"
      onClick={(event) => {
        event.preventDefault();
        scrollToHash(NEXT_SECTION, lenis);
      }}
    >
      <span className="relative flex h-10 w-[1.375rem] justify-center rounded-full border border-current pt-2">
        <span className="scroll-thumb h-1.5 w-1 rounded-full bg-current" />
      </span>
      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
        Scroll
      </span>
    </a>
  );
};
