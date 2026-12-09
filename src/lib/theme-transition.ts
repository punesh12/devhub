import motion from "@tokens/motion.json";

import { resolveTheme } from "@/lib/theme-store";

import type { ThemeName } from "@/types/site";

export const runCircularThemeTransition = (
  origin: HTMLElement | null,
  next: ThemeName,
  commit: (theme: ThemeName) => void,
  prefersReduced: boolean,
): void => {
  const canAnimate =
    !prefersReduced &&
    Boolean(origin) &&
    typeof document.startViewTransition === "function";

  if (!canAnimate || !origin) {
    commit(next);
    return;
  }

  const nextResolved = resolveTheme(next);
  const currentResolved = document.documentElement.dataset.theme;
  if (nextResolved === currentResolved) {
    commit(next);
    return;
  }

  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  document
    .startViewTransition(() => {
      commit(next);
    })
    .ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: motion.themeRevealMs,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      commit(next);
    });
};
