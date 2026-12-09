"use client";

import { useContext } from "react";

import { SmoothScrollContext } from "@/providers/smooth-scroll-context";

import type Lenis from "lenis";

export const useLenis = (): Lenis | null => {
  return useContext(SmoothScrollContext);
};
