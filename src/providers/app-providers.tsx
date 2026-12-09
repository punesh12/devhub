"use client";

import { ScrollToTop } from "@/components/scroll-to-top";
import { EnrollProvider } from "@/providers/enroll-provider";
import { SmoothScrollProvider } from "@/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/providers/theme-provider";

import type { ReactNode } from "react";

interface AppProvidersProps {
  children: ReactNode;
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <ScrollToTop />
        <EnrollProvider>{children}</EnrollProvider>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
};
