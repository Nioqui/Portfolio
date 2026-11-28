import { useRef } from "react";
import { useLanguage } from "../../i18n/context";
import { ArrowDown } from "lucide-react";
import FitText from "../ui/FitText";
import Asterisk from "../ui/Asterisk";
import HeroVeil from "../layout/HeroVeil";
import { gsap, SplitText, useGSAP, MQ, EASE } from "../../animation/gsap";
import { hero, site } from "../../content/site";
import useScrollTo from "../../hooks/useScrollTo";

// Wordmark font-size cap: it may grow until it fills the width, but never into the
// ~285px the header and statement need above it (the glyph box is ~0.92em tall).
const wordmarkMaxSize = (vh) => Math.max(0, (vh - 285) / 0.92);

/**
 * Hero owns the DarkVeil shader (HeroVeil) and fits inside one viewport.
 *
 * Scroll (midu.design-style): the hero is not pinned; it scrolls with the page.
 * Every [data-parallax] layer gets a positive translateY of `factor × viewport height`
 * over the hero's scroll, so it lags behind the page: a lower factor rises faster.
 * Factors nest (the location sits inside the wordmark layer), and the hero's
 * overflow-hidden edge cuts the lagging layers as the next section arrives.
 */
export default function Hero() {
  const root = useRef(null);
  const scrollTo = useScrollTo();
  const { t, l } = useLanguage();

  useGSAP(
    () => {
      const hero = root.current;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // ── Entrance ──────────────────────────────────────────────
        const statement = hero.querySelector("[data-hero-statement]");
        gsap.set(statement, { autoAlpha: 0 });

        // Wordmark: soft fade with a faint blur. Tweens the glyph masks, not the letters:
        // a mask's overflow-hidden would clip the blur halo of its own child.
        const glyphs = gsap.utils.toArray("[data-letter]", hero).map((el) => el.parentElement);

        gsap
          .timeline({ defaults: { ease: EASE.out }, delay: 0.2 })
          .from(glyphs, {
            autoAlpha: 0,
            filter: "blur(6px)",
            duration: 1.8,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "filter",
          })
          .from("[data-hero-meta]", { autoAlpha: 0, y: 14, duration: 1.1, stagger: 0.07 }, 0.7)
          .from("[data-hero-star]", { rotate: -120, scale: 0, duration: 1.6 }, 0.6);

        SplitText.create(statement, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) => {
            gsap.set(statement, { autoAlpha: 1 });
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.4,
              ease: EASE.out,
              stagger: 0.09,
              delay: 0.65,
            });
          },
        });

        // ── Scroll parallax (midu.design-style) ───────────────────
        // The hero scrolls away normally; each layer lags behind by its own
        // factor of the viewport height, so everything rises at a different speed.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(
            "[data-parallax]",
            { y: (_, el) => window.innerHeight * Number(el.dataset.parallax), ease: "none" },
            0,
          )
          .to("[data-hero-veil]", { autoAlpha: 0, ease: "power1.in" }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      tabIndex={-1}
      aria-label={t("hero.label")}
      className="relative z-10 h-svh min-h-[34rem] w-full overflow-hidden bg-[#0a0a0a] outline-none"
    >
      {/* Layout follows referencias/mi diseño.png, but always fits inside one viewport. */}
      <HeroVeil />

      <div data-hero-inner className="relative flex h-full flex-col">
        {/* Statement row: vertically centred in the space left above the wordmark. */}
        <div className="flex flex-1 items-center px-5 pt-20 md:px-[8vw]">
          <div className="flex w-full flex-col gap-8 text-[clamp(1.125rem,min(2.1vw,3.2vh),2.5rem)] leading-[1.27] md:flex-row md:items-start md:justify-between">
            {/* The role line stays outside the h1: SplitText re-splits the statement on
                font load and would freeze the animated asterisk mid-tween. */}
            <div data-parallax="0.3" className="text-primary-text will-change-transform">
              <p data-hero-meta className="inline-flex items-center gap-[0.3em]">
                {l(site.role)}
                <Asterisk data-hero-star className="size-[0.72em]" />
              </p>
              {/* max-width (not <br>) sets the desktop break: SplitText treats every <br> as a line break. */}
              <h1 data-hero-statement className="font-normal md:max-w-[15.5em]">
                {l(hero.statement).map((part, i) => (
                  <span key={i} className={part.accent ? "text-accent-primary" : undefined}>
                    {part.text}
                  </span>
                ))}
              </h1>
            </div>

            {/* Parallax lives on wrappers so it never fights the entrance tweens (same y). */}
            <div data-parallax="0.15" className="shrink-0 self-start will-change-transform md:mt-[1.27em]">
              <a
                href="#about"
                data-hero-meta
                onClick={(e) => scrollTo(e, "#about")}
                className="inline-flex items-center gap-[0.15em] text-[0.88em] leading-[1.44] text-primary-text/75 transition-colors duration-300 hover:text-primary-text"
              >
                {t("hero.scroll")}
                <ArrowDown strokeWidth={1.75} className="size-[0.62em] translate-y-[0.06em]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Location + wordmark: sits just above the bottom edge, capped by viewport height. */}
        <div className="px-3 pb-2 md:px-[1vw] md:pb-2.5">
          {/* flex, not text-center: an inline-block wordmark would sit on the line box and
              keep the font descent as a gap under the letters. */}
          <div data-parallax="0.42" className="flex w-full justify-center pt-8 text-primary-text will-change-transform">
            <FitText
              as="p"
              text={site.wordmark}
              label={`${site.name} — ${site.wordmark}`}
              tracking={-0.03}
              maxHeight={wordmarkMaxSize}
              // Pull the box down by the empty space Anton leaves under the glyphs.
              className="-mb-[0.03em]"
              before={
                <span data-parallax="-0.06" className="absolute bottom-full left-[0.05em] mb-[0.6vh] will-change-transform">
                  <span
                    data-hero-meta
                    className="block font-sans text-[clamp(0.875rem,1.2vw,1.15rem)] normal-case leading-none text-secondary-text"
                  >
                    {site.location}
                  </span>
                </span>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
