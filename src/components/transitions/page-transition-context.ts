"use client";

import { createContext, useContext, useState } from "react";

import { INTRO_TOTAL_DURATION, TRANSITION_DURATION } from "./timings";

type PageTransitionContextValue = {
  isInitialLoad: boolean;
  baseDelayOverride?: number;
};

export const PageTransitionContext =
  createContext<PageTransitionContextValue | null>(null);

export function usePageTransition() {
  const context = useContext(PageTransitionContext);

  if (!context) {
    throw new Error(
      "usePageTransition must be used within PageTransitionProvider",
    );
  }

  return context;
}

export function useRevealBaseDelay() {
  const { isInitialLoad, baseDelayOverride } = usePageTransition();

  const [mountedDuringIntro] = useState(isInitialLoad);

  if (baseDelayOverride !== undefined) return baseDelayOverride;

  return mountedDuringIntro ? INTRO_TOTAL_DURATION : TRANSITION_DURATION;
}
