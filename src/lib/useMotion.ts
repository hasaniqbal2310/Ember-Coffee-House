import { useLayoutEffect, useRef } from "react";
import { gsap, NO_PREFERENCE_QUERY, DESKTOP_QUERY } from "./motion";

type Ctx = { desktop: boolean };

/**
 * Scoped GSAP setup that only runs when the visitor has NOT asked for reduced motion.
 * Content is fully visible by default, so reduced-motion users get a calm static page.
 * The setup re-runs when the viewport crosses the desktop breakpoint.
 */
export function useMotion<T extends HTMLElement = HTMLElement>(setup: (root: T, ctx: Ctx) => void) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      { motion: NO_PREFERENCE_QUERY, desktop: DESKTOP_QUERY },
      (c) => {
        const { motion, desktop } = c.conditions as { motion: boolean; desktop: boolean };
        if (!motion || !ref.current) return;
        setup(ref.current, { desktop });
      },
      ref,
    );
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}
