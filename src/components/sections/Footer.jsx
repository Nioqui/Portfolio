import { useRef, useState } from "react";
import { useLanguage } from "../../i18n/context";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import SectionLabel from "../ui/SectionLabel";
import Magnetic from "../ui/Magnetic";
import Asterisk from "../ui/Asterisk";
import LocalTime from "../ui/LocalTime";
import WarpText from "../WarpText/WarpText";
import { gsap, useGSAP, MQ } from "../../animation/gsap";
import { setupReveals } from "../../animation/reveals";
import { site } from "../../content/site";
import useScrollTo from "../../hooks/useScrollTo";

// React Bits WarpText settings (reactbits.dev/text-animations/warp-text, "prism").
// fontWeight stays 400: Anton ships a single weight, 700 would be a synthetic bold.
const WARP = {
  warpStrength: 0,
  warpScale: 2.8,
  speed: 0.7,
  pointerStrength: 0,
  refraction: 0.03,
  chromatic: 0.8,
  idleDrift: 0.45,
  clickRipple: false,
};

const linkClass =
  "group relative inline-flex items-center gap-1.5 text-primary-text after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-accent-hover after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100";

export default function Footer() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  const scrollTo = useScrollTo();
  const { t, l } = useLanguage();
  const title = t("contact.title");
  const cta = t("contact.cta");

  useGSAP(
    () => {
      setupReveals(root.current);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.to("[data-footer-star]", {
          rotate: 360,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "max", scrub: true },
        });
      });
    },
    { scope: root },
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={root}
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="relative overflow-hidden pt-32 outline-none md:pt-52"
    >
      <div className="px-5 md:px-10">
        <SectionLabel index="04" label={t("contact.label")} />

        <div className="mt-12 grid grid-cols-12 items-end gap-x-5 gap-y-12 md:mt-20">
          <h2
            id="contact-title"
            data-lines
            className="col-span-12 font-display uppercase leading-[0.88] text-primary-text lg:col-span-9"
          >
            <span className="-mt-[0.15em] block overflow-hidden pt-[0.15em] text-[clamp(3.2rem,8.6vw,9rem)]">
              <span data-line className="block text-[clamp(3.2rem,8.6vw,9rem)]">{title[0]}</span>
            </span>
            <span className="-mt-[0.15em] block overflow-hidden pt-[0.15em] text-[clamp(3.2rem,8.6vw,9rem)]">
              <span data-line className="flex flex-wrap items-center gap-x-[0.22em] text-[clamp(3.2rem,8.6vw,9rem)]">
                {title[1]}
                <span className="text-accent-hover">{title[2]}</span>
                <Asterisk data-footer-star className="size-[0.5em] text-primary-text" />
              </span>
            </span>
          </h2>

          <div className="col-span-12 lg:col-span-3 lg:justify-self-end">
            <Magnetic strength={0.25}>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(l(site.whatsappMessage))}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("contact.ctaLabel")}
                className="grid size-36 place-items-center rounded-full bg-primary-text text-center text-sm font-medium text-background transition-colors duration-500 hover:bg-accent-hover md:size-44"
              >
                <span>
                  {cta[0]}
                  <br />
                  {cta[1]}
                  <ArrowUpRight size={18} strokeWidth={1.5} className="mx-auto mt-1" aria-hidden="true" />
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Details */}
        <div className="mt-24 grid grid-cols-12 gap-x-5 gap-y-10 md:mt-32">
          <div className="col-span-12 md:col-span-5">
            <div data-rule className="mb-5 h-px bg-borders" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-text">{t("contact.email")}</p>
            <div data-reveal className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={`mailto:${site.email}`} className={`${linkClass} text-[clamp(1.4rem,2.4vw,2.2rem)] tracking-[-0.02em]`}>
                {site.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="rounded-full border border-borders px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-secondary-text transition-colors duration-300 hover:border-accent-primary hover:text-primary-text"
              >
                <span aria-live="polite">{copied ? t("contact.copied") : t("contact.copy")}</span>
              </button>
            </div>
          </div>

          <div className="col-span-6 md:col-span-2 md:col-start-7">
            <div data-rule className="mb-5 h-px bg-borders" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-text">{t("contact.social")}</p>
            <ul data-reveal className="mt-4 space-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2">
            <div data-rule className="mb-5 h-px bg-borders" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-text">{t("contact.time")}</p>
            <p data-reveal className="mt-4 text-primary-text">
              <LocalTime />
              <span className="mt-1 block text-secondary-text">{site.location}</span>
            </p>
          </div>

          <div className="col-span-12 flex md:col-span-2 md:justify-end">
            <a
              href="#top"
              onClick={(e) => scrollTo(e, "#top")}
              className="group inline-flex items-center gap-3 self-end font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-text transition-colors hover:text-primary-text"
            >
              {t("contact.top")}
              <span className="grid size-9 place-items-center rounded-full border border-borders transition-colors group-hover:border-accent-primary">
                <ArrowUp size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Closing wordmark */}
      <div className="mt-24 px-3 md:mt-36 md:px-6">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-2 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-secondary-text md:px-4 md:text-[11px]">
          <span>
            © {site.name}
          </span>
          <span>{t("contact.credit")}</span>
        </div>
        {/* Height follows the width (NICODEV ink box is ~3:1), so the letters fill the row. */}
        <div className="w-full pb-2 text-primary-text md:pb-3">
          <WarpText
            {...WARP}
            text={site.wordmark}
            fontFamily="var(--font-display)"
            fontSize={1000}
            fontWeight={400}
            letterSpacing="-0.03em"
            lineHeight={1}
            fitWidth={0.985}
            fitHeight={1}
            align="bottom"
            style={{ aspectRatio: "3 / 1" }}
          />
        </div>
      </div>
    </footer>
  );
}
