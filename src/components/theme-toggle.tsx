"use client";

import { useCallback, useRef } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

import { cycleTheme } from "@/lib/theme-store";
import { runCircularThemeTransition } from "@/lib/theme-transition";
import { useIsClient } from "@/hooks/use-is-client";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useTheme } from "@/providers/theme-context";

import type { LucideIcon } from "lucide-react";
import type { ThemeName } from "@/types/site";

interface ThemeMeta {
  label: string;
  icon: LucideIcon;
  iconClassName: string;
}

const THEME_META: Record<ThemeName, ThemeMeta> = {
  system: {
    label: "System theme",
    icon: Monitor,
    iconClassName: "text-primary",
  },
  light: {
    label: "Light theme",
    icon: Sun,
    iconClassName: "text-amber",
  },
  dark: {
    label: "Dark theme",
    icon: Moon,
    iconClassName: "text-tertiary",
  },
};

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const prefersReduced = usePrefersReducedMotion();
  const isClient = useIsClient();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const meta = THEME_META[theme];
  const Icon = meta.icon;

  const onToggle = useCallback(() => {
    runCircularThemeTransition(
      buttonRef.current,
      cycleTheme(theme),
      setTheme,
      prefersReduced,
    );
  }, [prefersReduced, setTheme, theme]);

  if (!isClient) {
    return (
      <div
        className="inline-flex size-11 items-center justify-center rounded-sm"
        aria-hidden="true"
      >
        <div className="size-4 rounded-sm bg-on-surface-muted/20" />
      </div>
    );
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className="relative z-[1] inline-flex size-11 cursor-pointer items-center justify-center bg-transparent transition-transform duration-200 hover:opacity-80 active:scale-90"
      aria-label={`${meta.label}. Click to switch theme.`}
      onClick={onToggle}
    >
      <Icon size={16} strokeWidth={2} className={meta.iconClassName} aria-hidden="true" />
    </button>
  );
};
