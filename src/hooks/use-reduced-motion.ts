"use client";

import { useSyncExternalStore } from "react";

/* Motion's useReducedMotion reads the media query on the very first client
   render, but the server can't know it, so every component that renders
   differently under reduced motion broke hydration for those users. This
   reports false during hydration, matching the server HTML, then the real
   preference straight after, and follows it if it changes. */
const query = "(prefers-reduced-motion: reduce)";

/* One shared list: getSnapshot runs per render and per subscriber. */
let shared: MediaQueryList | null = null;

function getMediaQuery(): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return null;
  if (!shared) shared = window.matchMedia(query);
  return shared;
}

function subscribe(onChange: () => void) {
  const media = getMediaQuery();
  if (!media) return () => {};
  /* Safari < 14 only ships the deprecated addListener pair. */
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }
  media.addListener(onChange);
  return () => media.removeListener(onChange);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => getMediaQuery()?.matches ?? false,
    () => false,
  );
}
