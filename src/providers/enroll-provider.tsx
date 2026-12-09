"use client";

import { useState } from "react";

import { EnrollContext } from "@/providers/enroll-context";

import type { TrackId } from "@/types/site";
import type { ReactNode } from "react";

interface EnrollProviderProps {
  children: ReactNode;
}

export const EnrollProvider = ({ children }: EnrollProviderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [track, setTrack] = useState<TrackId>("3m");

  const openEnroll = (nextTrack: TrackId = "3m") => {
    setTrack(nextTrack);
    setIsOpen(true);
  };

  const closeEnroll = () => {
    setIsOpen(false);
  };

  return (
    <EnrollContext.Provider value={{ isOpen, track, openEnroll, closeEnroll }}>
      {children}
    </EnrollContext.Provider>
  );
};
