"use client";

import { useEffect } from "react";

// The smallest scale, so text never becomes too small to read.
const MIN_SCALE = 0.82;
// The largest scale. Content never grows past its designed size, so a section stays contained with space around it.
const MAX_SCALE = 1;
// Late layout changes (images, fonts, a slow first paint) can change a view's height, so the fit runs again after a short wait.
const LATE_FIT_DELAY_MS = 600;
// Smaller text also wraps onto fewer lines, so the height does not change in a straight line with the scale.
// A short binary search finds the largest scale that still fits, which keeps the text as large as possible.
const SEARCH_STEPS = 8;
// The same breakpoint as the phone and tablet layout in globals.css.
const NARROW_QUERY = "(max-width: 1000px)";

function naturalHeight(view: HTMLElement): number {
  const previous = view.style.minHeight;
  view.style.minHeight = "0px";
  const height = view.getBoundingClientRect().height;
  view.style.minHeight = previous;
  return height;
}

function fitViews(): void {
  const views = document.querySelectorAll<HTMLElement>(".view");
  const header = document.querySelector<HTMLElement>(".site-header");
  const headerHeight = header?.offsetHeight ?? 0;
  // On laptops the header stays on screen (sticky). On phones it scrolls away, so it only takes space above the first view.
  const isHeaderSticky = header !== null && getComputedStyle(header).position === "sticky";
  views.forEach((view, index) => {
    const space = window.innerHeight - (isHeaderSticky || index === 0 ? headerHeight : 0);
    // A stacked view is taller than the screen on purpose, so scaling it down would only shrink the text.
    if (view.hasAttribute("data-stacks-on-narrow") && window.matchMedia(NARROW_QUERY).matches) {
      view.style.setProperty("--fit", "1");
      return;
    }
    const fitsAt = (scale: number): boolean => {
      view.style.setProperty("--fit", scale.toFixed(3));
      return naturalHeight(view) <= space;
    };
    if (fitsAt(MAX_SCALE)) return;
    let low = MIN_SCALE;
    let high = MAX_SCALE;
    for (let step = 0; step < SEARCH_STEPS; step += 1) {
      const middle = (low + high) / 2;
      if (fitsAt(middle)) low = middle;
      else high = middle;
    }
    // If even MIN_SCALE does not fit, the view keeps MIN_SCALE and the visitor scrolls a little.
    view.style.setProperty("--fit", low.toFixed(3));
  });
}

// Scales each section's content down when it is taller than one screen. It never scales content up.
export default function ViewFit() {
  useEffect(() => {
    fitViews();
    document.fonts?.ready.then(fitViews).catch(() => undefined);
    const lateFit = window.setTimeout(fitViews, LATE_FIT_DELAY_MS);
    window.addEventListener("load", fitViews);
    window.addEventListener("resize", fitViews);
    return () => {
      window.clearTimeout(lateFit);
      window.removeEventListener("load", fitViews);
      window.removeEventListener("resize", fitViews);
    };
  }, []);
  return null;
}
