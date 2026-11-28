import DarkVeil from "../DarkVeil";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";

/**
 * DarkVeil shader, scoped to the Hero only. It fills the hero box, fades out with
 * the cover transition, and DarkVeil stops rendering once it leaves the viewport.
 */
export default function HeroVeil() {
  const reduce = usePrefersReducedMotion();

  return (
    <div data-hero-veil aria-hidden="true" className="pointer-events-none absolute inset-0 bg-background">
      <DarkVeil
        hueShift={0}
        noiseIntensity={0}
        scanlineIntensity={0}
        speed={reduce ? 0 : 1.8}
        scanlineFrequency={0.5}
        warpAmount={0}
      />
    </div>
  );
}
