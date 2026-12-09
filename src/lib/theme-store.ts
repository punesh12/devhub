import { THEME_CYCLE, THEME_STORAGE_KEY } from "@/constants/site";

import type { ResolvedTheme, ThemeName } from "@/types/site";

const THEME_EVENT = "devhub-theme-change";
const SYSTEM_QUERY = "(prefers-color-scheme: dark)";

export const isThemeName = (value: string): value is ThemeName =>
  value === "system" || value === "light" || value === "dark";

export const cycleTheme = (current: ThemeName): ThemeName => {
  const index = THEME_CYCLE.indexOf(current);
  const nextIndex = (index + 1) % THEME_CYCLE.length;
  return THEME_CYCLE[nextIndex] ?? "system";
};

export const resolveTheme = (theme: ThemeName): ResolvedTheme => {
  if (theme !== "system") {
    return theme;
  }

  if (typeof window === "undefined") {
    return "dark";
  }

  return window.matchMedia(SYSTEM_QUERY).matches ? "dark" : "light";
};

export const applyTheme = (
  theme: ThemeName,
  options: { persist?: boolean } = {},
) => {
  const persist = options.persist ?? true;
  const resolved = resolveTheme(theme);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
  if (persist) {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }
  window.dispatchEvent(new Event(THEME_EVENT));
};

export const subscribeTheme = (onChange: () => void): (() => void) => {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

export const getThemeSnapshot = (): ThemeName => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  if (stored && isThemeName(stored)) {
    return stored;
  }
  return "system";
};

export const getThemeServerSnapshot = (): ThemeName => "system";
