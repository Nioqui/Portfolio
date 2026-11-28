import { useCallback } from "react";
import { useLenis } from "lenis/react";

/** Smooth in-page navigation for "#id" links; falls back to native scrolling. */
export default function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (event, href) => {
      if (!href?.startsWith("#")) return;
      event?.preventDefault();
      const target = href === "#top" ? 0 : href;
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.6 });
      } else {
        const el = target === 0 ? document.body : document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth" });
      }
      // Move focus for keyboard and screen-reader users.
      const focusTarget = href === "#top" ? document.getElementById("top") : document.querySelector(href);
      focusTarget?.focus({ preventScroll: true });
    },
    [lenis],
  );
}
