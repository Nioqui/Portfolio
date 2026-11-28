import { useRef } from "react";
import { useLanguage } from "../../i18n/context";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "../ui/SectionLabel";
import FitText from "../ui/FitText";
import ProjectCover from "../projects/ProjectCover";
import { gsap, useGSAP, MQ, EASE } from "../../animation/gsap";
import { setupReveals } from "../../animation/reveals";
import { projects } from "../../content/projects";
import useScrollTo from "../../hooks/useScrollTo";

export default function Projects() {
  const root = useRef(null);
  const previewRef = useRef(null);
  const scrollTo = useScrollTo();
  const { t, l } = useLanguage();

  useGSAP(
    () => {
      setupReveals(root.current);
      const mm = gsap.matchMedia();

      // Heading letters rise as the stack hands over to the work.
      mm.add(MQ.motion, () => {
        gsap.from("[data-work-title] [data-letter]", {
          yPercent: 110,
          ease: "none",
          stagger: 0.04,
          scrollTrigger: {
            trigger: "[data-work-title]",
            start: "top bottom",
            end: "top 45%",
            scrub: 0.6,
          },
        });
      });

      // Floating stacked preview that follows the cursor (desktop pointers only).
      mm.add(`${MQ.finePointer} and ${MQ.desktop}`, () => {
        const preview = previewRef.current;
        const track = preview.querySelector("[data-track]");
        const list = root.current.querySelector("[data-list]");
        const reduce = window.matchMedia(MQ.reduce).matches;

        gsap.set(preview, { xPercent: -50, yPercent: -50, autoAlpha: 1 });
        const xTo = gsap.quickTo(preview, "x", {
          duration: reduce ? 0 : 0.7,
          ease: EASE.soft,
        });
        const yTo = gsap.quickTo(preview, "y", {
          duration: reduce ? 0 : 0.7,
          ease: EASE.soft,
        });

        const move = (e) => {
          xTo(e.clientX);
          yTo(e.clientY);
        };
        const show = (e) => {
          gsap.set(preview, { x: e.clientX, y: e.clientY });
          gsap.to(preview, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.7,
            ease: EASE.out,
            overwrite: "auto",
          });
        };
        const hide = () =>
          gsap.to(preview, {
            clipPath: "inset(50% 50% 50% 50%)",
            duration: 0.5,
            ease: EASE.soft,
            overwrite: "auto",
          });

        const enterRow = Array.from(list.querySelectorAll("[data-row]"), (row, i) => {
          const fn = () =>
            gsap.to(track, {
              yPercent: -100 * i,
              duration: reduce ? 0 : 0.8,
              ease: EASE.inOut,
              overwrite: true,
            });
          row.addEventListener("pointerenter", fn);
          return [row, fn];
        });

        list.addEventListener("pointermove", move);
        list.addEventListener("pointerenter", show);
        list.addEventListener("pointerleave", hide);

        return () => {
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerenter", show);
          list.removeEventListener("pointerleave", hide);
          enterRow.forEach(([row, fn]) => row.removeEventListener("pointerenter", fn));
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      id="work"
      ref={root}
      tabIndex={-1}
      aria-labelledby="work-title"
      className="relative px-5 pt-32 outline-none md:px-10 md:pt-52"
    >
      <div className="flex items-end justify-between">
        <SectionLabel index="03" label={t("work.label")} />
        <span data-reveal className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-text">
          {t("work.count", { n: String(projects.length).padStart(2, "0") })}
        </span>
      </div>

      <h2 id="work-title" data-work-title className="mt-8 w-full text-primary-text md:mt-12">
        <FitText text={t("work.title")} />
      </h2>

      {/* Index */}
      <ul data-list className="group/list mt-16 md:mt-28">
        {projects.map((p, i) => {
          // Rows without a link stay plain blocks: no dead anchors, no arrow.
          const Row = p.href ? "a" : "div";
          const external = p.href?.startsWith("http");
          return (
            <li key={p.id} data-row>
              <div data-rule data-delay={i * 0.08} className="h-px w-full bg-primary-text/15" />
              <Row
                {...(p.href && {
                  href: p.href,
                  onClick: (e) => scrollTo(e, p.href),
                  target: external ? "_blank" : undefined,
                  rel: external ? "noopener noreferrer" : undefined,
                })}
                className="group/row block py-8 transition-opacity duration-500 md:py-10 lg:cursor-none lg:group-hover/list:opacity-35 lg:hover:!opacity-100 focus-visible:!opacity-100"
              >
                {/* Inline cover for touch and small screens */}
                <div className="mb-6 aspect-[4/3] overflow-hidden rounded-sm lg:hidden">
                  <ProjectCover project={p} index={i} />
                </div>

                <div data-reveal className="grid grid-cols-12 items-baseline gap-x-5 gap-y-3">
                  <span className="col-span-2 font-mono text-[11px] tracking-[0.18em] text-secondary-text md:col-span-1">
                    0{i + 1}
                  </span>

                  <h3 className="col-span-10 font-display text-[clamp(2.6rem,6.4vw,6.5rem)] uppercase leading-[0.88] text-primary-text transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:col-span-6 lg:group-hover/row:translate-x-6">
                    {p.title}
                  </h3>

                  <div className="col-span-10 col-start-3 flex flex-col gap-2 md:col-span-3 md:col-start-auto">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary-text">
                      {l(p.role)}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary-text/70">
                      {p.tags.join(" · ")}
                    </span>
                    {p.status && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-hover">
                        {l(p.status)}
                      </span>
                    )}
                  </div>

                  <div className="col-span-10 col-start-3 flex items-center justify-end md:col-span-2 md:col-start-auto">
                    {p.href && (
                      <span className="grid size-10 place-items-center rounded-full border border-primary-text/20 text-primary-text transition-all duration-500 group-hover/row:rotate-45 group-hover/row:border-accent-primary group-hover/row:bg-accent-primary lg:size-12">
                        <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <p className="col-span-10 col-start-3 max-w-[52ch] text-primary-text/75 md:col-span-6 md:col-start-2">
                    {l(p.description)}
                  </p>
                </div>
              </Row>
            </li>
          );
        })}
        <li aria-hidden="true" className="h-px w-full bg-primary-text/15" />
      </ul>

      {/* Floating preview (desktop) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 z-40 hidden aspect-[4/3] w-[clamp(20rem,28vw,30rem)] lg:block"
        style={{ clipPath: "inset(50% 50% 50% 50%)" }}
      >
        <div className="size-full overflow-hidden rounded-sm">
          <div data-track className="size-full will-change-transform">
            {projects.map((p, i) => (
              <div key={p.id} className="size-full">
                <ProjectCover project={p} index={i} />
              </div>
            ))}
          </div>
        </div>
        <span className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent-primary text-center font-mono text-[10px] uppercase leading-tight tracking-[0.18em] text-primary-text">
          View
          <br />
          project
        </span>
      </div>
    </section>
  );
}
