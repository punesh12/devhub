"use client";

import { createContext, useContext } from "react";

import type { TrackId } from "@/types/site";

export interface EnrollContextValue {
  isOpen: boolean;
  track: TrackId;
  openEnroll: (track?: TrackId) => void;
  closeEnroll: () => void;
}

export const EnrollContext = createContext<EnrollContextValue | null>(null);

export const useEnroll = (): EnrollContextValue => {
  const value = useContext(EnrollContext);
  if (!value) {
    throw new Error("useEnroll must be used within EnrollProvider");
  }
  return value;
};
