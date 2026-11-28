import { useRef } from "react";
import { gsap, useGSAP, MQ, EASE } from "../../animation/gsap";

/*
 * Decorative mini-scenes for the Techstack bento: each card shows what happens at
 * that stage instead of only listing tool names. All colours come from the palette
 * tokens, so they follow the light/dark zones. Without motion they render their
 * final state; looping scenes pause while off screen.
 */

const loopTrigger = (el) => ({
  trigger: el,
  start: "top bottom",
  end: "bottom top",
  toggleActions: "play pause resume pause",
});

function useScene(build) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => build(ref.current));
    },
    { scope: ref },
  );
  return ref;
}

function Caret() {
  return <span className="ml-0.5 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] animate-[caret_1s_steps(1)_infinite] bg-accent-primary" />;
}

/* ---------------------------------------------------------------- Develop */

// [text, tone] pairs per line; tones map to token colours below.
const CODE = [
  [["export function ", "kw"], ["Card", "fn"], ["({ title, children }) {", ""]],
  [["  return (", "kw"]],
  [["    <article ", ""], ["className", "attr"], ["=", ""], ['"card"', "str"], [">", ""]],
  [["      <h3>", ""], ["{title}", "fn"], ["</h3>", ""]],
  [["      {children}", "fn"]],
  [["    </article>", ""]],
  [["  );", ""]],
  [["}", ""]],
];

const TONES = {
  kw: "text-accent-primary",
  fn: "text-primary-text",
  attr: "text-accent-hover",
  str: "text-secondary-text",
  "": "text-primary-text/70",
};

export function DevelopScene() {
  const ref = useScene((el) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" } });
    el.querySelectorAll("[data-code-line]").forEach((line) => {
      const chars = Math.max(line.textContent.length, 1);
      // Stepped clip reveal reads as typing, one character per step.
      tl.fromTo(
        line,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: chars * 0.022, ease: `steps(${chars})` },
      );
    });
  });

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden rounded-xl border border-primary-text/10 bg-primary-text/[0.03]">
      <div className="flex items-center gap-1.5 border-b border-primary-text/10 px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-primary-text/20" />
        ))}
        <span className="ml-3 font-mono text-[11px] text-secondary-text">Card.jsx</span>
      </div>
      <pre className="overflow-hidden p-4 font-mono text-[11px] leading-[1.75] sm:text-[13px]">
        {CODE.map((tokens, i) => (
          <span key={i} className="flex">
            <span className="w-7 shrink-0 select-none text-secondary-text/60">{i + 1}</span>
            <span data-code-line className="inline-block whitespace-pre">
              {tokens.map(([text, tone], j) => (
                <span key={j} className={TONES[tone]}>
                  {text}
                </span>
              ))}
              {i === CODE.length - 1 && <Caret />}
            </span>
          </span>
        ))}
      </pre>
    </div>
  );
}

/* ----------------------------------------------------------------- Design */

const SWATCHES = ["bg-background", "bg-primary-text", "bg-accent-primary", "bg-secondary-text"];

export function DesignScene() {
  const ref = useScene((el) => {
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } })
      .from(el.querySelector("[data-specimen]"), { yPercent: 40, autoAlpha: 0, duration: 1, ease: EASE.out })
      .from(el.querySelectorAll("[data-swatch]"), { scale: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.08 }, "-=0.6");
  });

  return (
    <div ref={ref} aria-hidden="true" className="flex items-end justify-between gap-4">
      <div className="overflow-hidden">
        <span data-specimen className="block font-display text-[5.5rem] leading-[0.8] text-primary-text">
          Aa
        </span>
      </div>
      <div className="flex flex-col items-end gap-3">
        <div className="flex -space-x-2">
          {SWATCHES.map((bg) => (
            <span key={bg} data-swatch className={`size-8 rounded-full ring-2 ring-surface ${bg}`} />
          ))}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-secondary-text">Anton / Switzer</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------- AI */

const PROMPT = "refactor the header menu";
const REPLIES = ["read Header.jsx", "3 edits applied", "lint passed — review me"];

export function AIScene() {
  const ref = useScene((el) => {
    const prompt = el.querySelector("[data-prompt]");
    const replies = el.querySelectorAll("[data-reply]");
    gsap
      .timeline({ repeat: -1, repeatDelay: 3, scrollTrigger: loopTrigger(el) })
      .set(replies, { autoAlpha: 0 })
      .fromTo(
        prompt,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: PROMPT.length * 0.045, ease: `steps(${PROMPT.length})` },
      )
      .to(replies, { autoAlpha: 1, duration: 0.01, stagger: 0.55 }, "+=0.5");
  });

  return (
    <div ref={ref} aria-hidden="true" className="rounded-xl border border-primary-text/10 bg-primary-text/[0.03] p-4 font-mono text-[12px] leading-[1.8]">
      <p className="text-primary-text">
        <span className="text-accent-primary">&gt; </span>
        <span data-prompt className="inline-block whitespace-pre align-bottom">
          {PROMPT}
        </span>
        <Caret />
      </p>
      {REPLIES.map((line) => (
        <p key={line} data-reply className="text-secondary-text">
          <span className="text-accent-primary">✓ </span>
          {line}
        </p>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- Animate */

const W = 200;
const H = 110;
// expo.out sampled into a path: x is time, y is progress (SVG y grows downwards).
const EXPO_PATH = Array.from({ length: 41 }, (_, i) => {
  const t = i / 40;
  const p = t === 1 ? 1 : 1 - 2 ** (-10 * t);
  return `${i ? "L" : "M"}${(t * W).toFixed(1)},${(H - p * H).toFixed(1)}`;
}).join(" ");

export function AnimateScene() {
  const ref = useScene((el) => {
    const path = el.querySelector("[data-curve]");
    const length = path.getTotalLength();
    gsap.fromTo(
      path,
      { strokeDasharray: length, strokeDashoffset: length },
      { strokeDashoffset: 0, duration: 1.4, ease: EASE.inOut, scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } },
    );
    // Linear x + expo.out y traces exactly the drawn curve.
    const dot = el.querySelector("[data-dot]");
    gsap
      .timeline({ repeat: -1, repeatDelay: 0.8, delay: 1.4, scrollTrigger: loopTrigger(el) })
      .fromTo(dot, { attr: { cx: 0 } }, { attr: { cx: W }, duration: 1.6, ease: "none" }, 0)
      .fromTo(dot, { attr: { cy: H } }, { attr: { cy: 0 }, duration: 1.6, ease: "expo.out" }, 0);
  });

  return (
    <div ref={ref} aria-hidden="true" className="flex flex-col gap-3">
      <svg viewBox={`-6 -6 ${W + 12} ${H + 12}`} className="w-full overflow-visible">
        <path d={`M0,0 V${H} H${W}`} fill="none" className="stroke-primary-text/15" strokeWidth="1" />
        <path data-curve d={EXPO_PATH} fill="none" className="stroke-primary-text" strokeWidth="1.5" strokeLinecap="round" />
        <circle data-dot cx={W} cy={0} r="5" className="fill-accent-primary" />
      </svg>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-secondary-text">ease: expo.out</span>
    </div>
  );
}

/* ------------------------------------------------------------------- Ship */

const COMMITS = [
  ["a1f3c9e", "feat: bento techstack"],
  ["7be21d4", "fix: menu scrollbar flash"],
  ["03c8f11", "style: light palette from the stack down"],
];

export function ShipScene() {
  const ref = useScene((el) => {
    gsap.from(el.querySelectorAll("[data-log]"), {
      x: -12,
      autoAlpha: 0,
      duration: 0.7,
      ease: EASE.out,
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
    });
  });

  return (
    <div ref={ref} aria-hidden="true" className="font-mono text-[12px] leading-[2]">
      {COMMITS.map(([hash, msg]) => (
        <p key={hash} data-log className="flex gap-3 truncate">
          <span className="text-secondary-text">●</span>
          <span className="text-accent-hover">{hash}</span>
          <span className="truncate text-primary-text/80">{msg}</span>
        </p>
      ))}
      <p data-log className="mt-1 flex items-center gap-3 text-primary-text">
        <span className="relative grid size-2.5 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-accent-primary/60" />
          <span className="size-2 rounded-full bg-accent-primary" />
        </span>
        deployed · production
      </p>
    </div>
  );
}
