import { useEffect, useRef } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap, ScrollTrigger } from "../../animation/gsap";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";

// Lenis is driven by GSAP's ticker so ScrollTrigger and smooth scroll share one clock.
function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const update = (time) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.1, smoothWheel: !reduce, anchors: false }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
