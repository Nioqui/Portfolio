import { gsap, SplitText, MQ, EASE } from "./gsap";

/**
 * Declarative scroll reveals shared by every section.
 * Call inside useGSAP so everything is reverted on unmount.
 *
 *  [data-split]          text is split into masked lines that rise into view
 *  [data-lines] > [data-line]  hand-authored lines (mixed sizes) that rise into view
 *  [data-reveal]         element fades up with a short blur settle
 *  [data-rule]           hairline that draws from left to right
 *  data-delay="0.2"      optional delay (seconds) on any of the above
 */
export function setupReveals(root) {
  const mm = gsap.matchMedia();

  mm.add(MQ.motion, () => {
    const delayOf = (el) => Number(el.dataset.delay || 0);
    const trigger = (el, start = "top 88%") => ({ trigger: el, start, toggleActions: "play none none none" });

    root.querySelectorAll("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.2,
            ease: EASE.out,
            stagger: 0.08,
            delay: delayOf(el),
            scrollTrigger: trigger(el),
          }),
      });
    });

    root.querySelectorAll("[data-lines]").forEach((el) => {
      gsap.from(el.querySelectorAll("[data-line]"), {
        yPercent: 105,
        duration: 1.3,
        ease: EASE.out,
        stagger: 0.1,
        delay: delayOf(el),
        scrollTrigger: trigger(el, "top 80%"),
      });
    });

    root.querySelectorAll("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        autoAlpha: 0,
        y: 28,
        filter: "blur(6px)",
        duration: 1.1,
        ease: EASE.out,
        delay: delayOf(el),
        clearProps: "filter",
        scrollTrigger: trigger(el),
      });
    });

    root.querySelectorAll("[data-rule]").forEach((el) => {
      gsap.from(el, {
        scaleX: 0,
        transformOrigin: "0% 50%",
        duration: 1.4,
        ease: EASE.inOut,
        delay: delayOf(el),
        scrollTrigger: trigger(el, "top 92%"),
      });
    });
  });

  return mm;
}
