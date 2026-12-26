import { useLayoutEffect, useState, type RefObject } from "react";

/**
 * Compaction level for the resume sheet, 0 = template defaults.
 * Each level tightens leading/spacing (and at 2–3, font size by half a point)
 * exactly the way a LaTeX author would nudge `\vspace` to keep the resume on
 * one page. The design stays identical across resumes, only the fit changes.
 * See `.resume-doc[data-fit]` in resume.css.
 */
export type FitLevel = 0 | 1 | 2 | 3;

const PAGE_HEIGHT_PX = 11 * 96; // US Letter at CSS 96dpi

/**
 * Measure the resume at full page width (using an off-screen clone, so the
 * on-screen column width doesn't matter) and return the smallest fit level
 * that keeps it on one page. Re-runs whenever `deps` change and once fonts
 * finish loading (Computer Modern is a webfont).
 */
export function useOnePageFit(
  ref: RefObject<HTMLElement | null>,
  deps: readonly unknown[],
): FitLevel {
  const [fit, setFit] = useState<FitLevel>(0);

  useLayoutEffect(() => {
    let cancelled = false;
    const measure = () => {
      const el = ref.current;
      if (!el || cancelled) return;
      const clone = el.cloneNode(true) as HTMLElement;
      clone.removeAttribute("id");
      clone.style.cssText =
        "position:absolute;left:-20000px;top:0;width:8.5in;max-width:none;height:auto;visibility:hidden;pointer-events:none;";
      document.body.appendChild(clone);
      let level = 0;
      for (; level <= 3; level++) {
        clone.dataset.fit = String(level);
        if (clone.scrollHeight <= PAGE_HEIGHT_PX + 1) break;
      }
      document.body.removeChild(clone);
      if (!cancelled) setFit(Math.min(level, 3) as FitLevel);
    };
    measure();
    // Webfont metrics differ from the fallback, measure again once loaded.
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, deps);

  return fit;
}
