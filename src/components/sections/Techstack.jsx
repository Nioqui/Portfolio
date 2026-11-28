import { useRef } from "react";
import { useLanguage } from "../../i18n/context";
import SectionLabel from "../ui/SectionLabel";
import { gsap, useGSAP, MQ, EASE } from "../../animation/gsap";
import { setupReveals } from "../../animation/reveals";
import { CodeXml, PenTool, Rocket, Sparkles, Spline } from "lucide-react";
import { stack } from "../../content/stack";
import { AIScene, AnimateScene, DesignScene, DevelopScene, ShipScene } from "../stack/StackScenes";

// Presentation per category: icon and bento placement (6-column grid on desktop).
const CARDS = {
  Develop: { Icon: CodeXml, span: "md:col-span-2 lg:col-span-4 lg:row-span-2", dark: true },
  Design: { Icon: PenTool, span: "lg:col-span-2" },
  AI: { Icon: Sparkles, span: "lg:col-span-2" },
  Animate: { Icon: Spline, span: "lg:col-span-2" },
  Ship: { Icon: Rocket, span: "lg:col-span-4" },
};
const FALLBACK_CARD = { Icon: Sparkles, span: "lg:col-span-2" };

// What each stage looks like in practice, shown inside its card.
const SCENES = {
  Develop: DevelopScene,
  Design: DesignScene,
  AI: AIScene,
  Animate: AnimateScene,
  Ship: ShipScene,
};

const toolCount = stack.reduce((n, s) => n + s.tools.length, 0);

export default function Techstack() {
  const root = useRef(null);
  const { t, l } = useLanguage();
  const title = t("stack.title");

  useGSAP(
    () => {
      setupReveals(root.current);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Each card rises on its own trigger, then its contents settle in.
        root.current.querySelectorAll("[data-card]").forEach((card, i) => {
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none none" } })
            .from(card, {
              y: 48,
              autoAlpha: 0,
              clipPath: "inset(12% 0% 0% 0% round 1rem)",
              duration: 1.1,
              ease: EASE.out,
              delay: (i % 3) * 0.08,
              clearProps: "clipPath",
            })
            .from(
              card.querySelectorAll("[data-card-item]"),
              { y: 14, autoAlpha: 0, duration: 0.8, ease: EASE.out, stagger: 0.035 },
              "-=0.7",
            );
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="stack"
      ref={root}
      tabIndex={-1}
      aria-labelledby="stack-title"
      className="relative px-5 pt-24 outline-none md:px-10 md:pt-40"
    >
      <div className="grid grid-cols-12 gap-x-5">
        <div className="col-span-12 md:col-span-4">
          <SectionLabel index="02" label={t("stack.label")} />
          <p data-reveal className="mt-8 max-w-[30ch] text-secondary-text">
            {t("stack.intro")}
          </p>
          <p data-reveal data-delay="0.1" className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-text">
            {t("stack.count", { tools: toolCount, stages: stack.length })}
          </p>
        </div>

        <h2
          id="stack-title"
          data-lines
          className="col-span-12 mt-14 font-display uppercase leading-[0.86] [html[lang=es]_&]:leading-[1.08] tracking-[-0.01em] text-primary-text md:col-span-8 md:mt-0"
        >
          <span className="-mt-[0.15em] block overflow-hidden pt-[0.15em] text-[clamp(1.8rem,4vw,3.6rem)]">
            <span data-line className="block text-[clamp(1.8rem,4vw,3.6rem)]">{title[0]}</span>
          </span>
          <span className="-mt-[0.15em] block overflow-hidden pt-[0.15em] text-[clamp(4rem,12vw,12.5rem)]">
            <span data-line className="block text-[clamp(4rem,12vw,12.5rem)]">{title[1]}</span>
          </span>
          <span className="-mt-[0.15em] block overflow-hidden pt-[0.15em] text-[clamp(4rem,12vw,12.5rem)]">
            <span data-line className="block text-[clamp(4rem,12vw,12.5rem)]">
              {title[2]}<span className="text-accent-primary">{title[3]}</span>
            </span>
          </span>
        </h2>
      </div>

      {/* Bento: Develop is the hero card (dark island), the rest fill around it. */}
      <ul data-bento className="mt-24 grid grid-cols-1 gap-3 md:mt-36 md:grid-flow-dense md:grid-cols-2 lg:grid-cols-6 lg:auto-rows-[minmax(17rem,auto)]">
        {stack.map((s, i) => {
          const { Icon, span, dark } = CARDS[s.stage] ?? FALLBACK_CARD;
          const Scene = SCENES[s.stage];
          return (
            <li
              key={s.stage}
              data-card
              className={`group relative flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-2xl p-6 md:p-8 ${span} ${
                dark ? "theme-dark bg-background text-primary-text" : "bg-surface"
              }`}
            >
              <div data-card-item className="flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-[0.18em] text-secondary-text">
                  0{i + 1} / {s.tools.length} {s.tools.length === 1 ? t("stack.tool") : t("stack.tools")}
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full border border-primary-text/15 text-primary-text transition-colors duration-500 group-hover:border-accent-primary group-hover:bg-accent-primary group-hover:text-[#111]"
                >
                  <Icon size={20} strokeWidth={1.5} className="transition-transform duration-500 ease-out group-hover:-rotate-12" />
                </span>
              </div>

              {Scene && (
                <div className="my-8 flex flex-1 flex-col justify-center">
                  <Scene />
                </div>
              )}

              <div className={Scene ? undefined : "mt-12"}>
                <h3
                  data-card-item
                  className={`font-display uppercase leading-[0.88] text-primary-text ${
                    dark ? "text-[clamp(3rem,7vw,6.5rem)]" : "text-[clamp(2.2rem,3.4vw,3.4rem)]"
                  }`}
                >
                  {l(s.label)}
                </h3>
                <p data-card-item className="mt-3 max-w-[38ch] text-sm leading-relaxed text-secondary-text">
                  {l(s.note)}
                </p>

                <ul aria-label={t("stack.toolsOf", { stage: l(s.label) })} className="mt-6 flex flex-wrap gap-2">
                  {s.tools.map((tool) => (
                    <li
                      key={tool}
                      data-card-item
                      className="rounded-full border border-primary-text/15 px-3.5 py-1.5 text-[13px] text-primary-text/90 transition-colors duration-300 hover:border-accent-primary hover:text-primary-text"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
