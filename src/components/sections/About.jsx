import { useRef } from "react";
import { useLanguage } from "../../i18n/context";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "../ui/SectionLabel";
import Asterisk from "../ui/Asterisk";
import { gsap, SplitText, useGSAP, MQ } from "../../animation/gsap";
import { setupReveals } from "../../animation/reveals";
import { about } from "../../content/site";
import useScrollTo from "../../hooks/useScrollTo";

export default function About() {
  const root = useRef(null);
  const scrollTo = useScrollTo();
  const { t, l } = useLanguage();
  const pillars = t("about.pillars");

  useGSAP(
    () => {
      setupReveals(root.current);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Statement brightens word by word as it is read.
        const statement = root.current.querySelector("[data-statement]");
        SplitText.create(statement, {
          type: "words",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.14 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: statement, start: "top 78%", end: "bottom 42%", scrub: true },
              },
            ),
        });

        gsap.to("[data-about-star]", {
          rotate: 270,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });

        // Transition band into the stack: a slow typographic drift.
        gsap.fromTo(
          "[data-band]",
          { xPercent: 0 },
          {
            xPercent: -38,
            ease: "none",
            scrollTrigger: { trigger: "[data-band]", start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section
      id="about"
      ref={root}
      tabIndex={-1}
      aria-labelledby="about-title"
      className="relative overflow-hidden pt-24 outline-none md:pt-36"
    >
      <div className="px-5 md:px-10">
        <SectionLabel index="01" label={t("about.label")} />

        {/* Statement */}
        <div className="relative mt-14 md:mt-24">
          <Asterisk
            data-about-star
            className="pointer-events-none absolute -top-6 right-[4%] z-10 hidden size-[clamp(7rem,13vw,13rem)] text-primary-text mix-blend-difference md:block"
          />
          <h2
            id="about-title"
            data-statement
            className="relative max-w-[16ch] text-[clamp(2.4rem,6.6vw,6.6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-primary-text"
          >
            {l(about.statement).map((part, i) => (
              <span key={i} className={part.accent ? "text-accent-hover" : undefined}>
                {part.text}
              </span>
            ))}
          </h2>
        </div>

        {/* Body: plain text, no rules or labels. */}
        <div className="mt-20 grid grid-cols-12 gap-x-5 md:mt-32">
          <div className="col-span-12 max-w-[40ch] text-base leading-relaxed text-primary-text/85 md:col-span-5 md:col-start-7 md:text-[1.05rem]">
            <p data-reveal>{l(about.intro)}</p>
            <p data-reveal data-delay="0.1" className="mt-5">
              {l(about.approach)}
            </p>

            <ul data-reveal data-delay="0.2" className="mt-8 space-y-3">
              {l(about.principles).map((p) => (
                <li key={p.title}>
                  <span className="text-primary-text">{p.title}.</span>{" "}
                  <span className="text-secondary-text">{p.body}</span>
                </li>
              ))}
            </ul>

            <div data-reveal data-delay="0.3" className="mt-9">
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, "#contact")}
                className="group inline-flex items-center gap-1.5 rounded-md bg-primary-text/[0.07] px-4 py-2 text-sm text-primary-text transition-colors duration-300 hover:bg-accent-primary"
              >
                {t("about.cta")}
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Typographic band — bridges About into the stack */}
      <div aria-hidden="true" className="mt-28 overflow-hidden py-6 md:mt-44">
        <div data-band className="flex w-max items-center gap-[4vw] whitespace-nowrap font-display text-[clamp(5rem,15vw,15rem)] uppercase leading-none text-primary-text">
          {[...pillars, ...pillars, ...pillars].map((word, i) => (
            <span key={i} className="flex items-center gap-[4vw]">
              <span className={i % 3 === 2 ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.5)]" : undefined}>
                {word}
              </span>
              <Asterisk className="size-[0.42em] text-accent-primary" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
