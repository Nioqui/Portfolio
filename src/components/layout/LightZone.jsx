import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "../../animation/gsap";

/**
 * Light section of the page (Techstack onwards), built as a curtain: a rounded light
 * panel with its own fixed palette rises over About, while About recedes behind it
 * (slight scale + fade).
 *
 * Only transform/opacity are animated, on one element, so it stays on the GPU. Measured
 * alternatives that recoloured the whole page (palette tween per frame, CSS transitions
 * on every element, View Transitions) all stuttered or ghosted while scrolling.
 */
export default function LightZone({ children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const zone = ref.current;
      const root = document.documentElement;

      // The header flips to the light palette once the panel sits under it (~bar middle).
      ScrollTrigger.create({
        trigger: zone,
        start: "top top+=44",
        end: "max",
        toggleClass: { targets: root, className: "header-light" },
      });

      // The section the curtain covers: About, rendered right before the zone in <main>.
      const behind = zone.previousElementSibling;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        if (!behind) return;
        gsap.set(behind, { willChange: "transform, opacity", transformOrigin: "50% 100%" });
        gsap.to(behind, {
          scale: 0.94,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: zone, start: "top bottom", end: "top top", scrub: true },
        });
      });

      return () => root.classList.remove("header-light");
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="theme-light relative z-10 rounded-t-[2rem] bg-background shadow-[0_-30px_80px_rgba(0,0,0,0.45)] md:rounded-t-[3rem]"
    >
      {children}
    </div>
  );
}
