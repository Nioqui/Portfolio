import { useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "../../animation/gsap";

/**
 * Monumental single-line wordmark that always spans its container width.
 * Each glyph sits in its own mask so it can be revealed with [data-letter].
 * `tracking` (em) tightens or loosens the gap between glyphs, never after the last one.
 * `maxHeight` caps the font size: a fraction of the viewport height, or a function
 * (viewportHeight) => px for richer rules (keep it stable, e.g. module level), so the
 * wordmark never pushes past the fold on wide or short screens.
 * `before` renders inside the wordmark box (e.g. an absolutely positioned caption).
 */
export default function FitText({ text, className = "", as: Tag = "span", label, tracking = 0, maxHeight, before }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const fit = () => {
      el.style.fontSize = "100px";
      const measured = el.getBoundingClientRect().width;
      if (!measured) return;
      // 0.995 avoids sub-pixel overflow that would trigger horizontal scroll.
      const byWidth = (parent.clientWidth / measured) * 100 * 0.995;
      const vh = window.innerHeight;
      const byHeight =
        typeof maxHeight === "function" ? maxHeight(vh) : maxHeight ? vh * maxHeight : Infinity;
      el.style.fontSize = `${Math.min(byWidth, byHeight)}px`;
    };

    fit();
    // Final metrics are only known once Anton loads; scroll positions depend on them.
    document.fonts?.ready.then(() => {
      fit();
      ScrollTrigger.refresh();
    });
    const observer = new ResizeObserver(fit);
    observer.observe(parent);
    if (maxHeight) window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [text, tracking, maxHeight]);

  return (
    <Tag
      ref={ref}
      aria-label={label ?? text}
      className={`relative inline-block whitespace-nowrap font-display uppercase leading-[0.82] ${className}`}
    >
      {before}
      {text.split("").map((char, i, chars) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.04em] pt-[0.06em] align-bottom"
          style={tracking && i < chars.length - 1 ? { marginRight: `${tracking}em` } : undefined}
        >
          <span data-letter className="inline-block will-change-transform">
            {char === " " ? " " : char}
          </span>
        </span>
      ))}
    </Tag>
  );
}
