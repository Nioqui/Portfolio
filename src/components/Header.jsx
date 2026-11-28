import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, LayoutGrid, Layers, Mail, UserRound } from "lucide-react";
import Logo from "./logo";
import Magnetic from "./ui/Magnetic";
import LangSwitch from "./ui/LangSwitch";
import { useLanguage } from "../i18n/context";
import { gsap, useGSAP, MQ, EASE } from "../animation/gsap";
import { site } from "../content/site";
import useScrollTo from "../hooks/useScrollTo";

// Visual per nav entry; glows rotate so each thumbnail stays distinct but on-palette.
const THUMBS = {
  "#about": { Icon: UserRound, glow: "75% 20%" },
  "#stack": { Icon: Layers, glow: "25% 80%" },
  "#work": { Icon: LayoutGrid, glow: "80% 80%" },
  "#contact": { Icon: Mail, glow: "20% 25%" },
};

const PANEL_WIDTH = 464;
const VIEWPORT_GUTTER = 24;

function MenuThumb({ href }) {
  const { Icon, glow } = THUMBS[href] ?? THUMBS["#about"];
  return (
    <span
      aria-hidden="true"
      className="relative grid h-[4.75rem] w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#050505] ring-1 ring-white/5 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      style={{
        backgroundImage: `radial-gradient(circle at ${glow}, color-mix(in srgb, var(--color-accent-primary) 55%, transparent), transparent 62%),
          linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 12px 12px, 12px 12px",
      }}
    >
      <Icon size={28} strokeWidth={1.5} className="text-primary-text transition-transform duration-500 ease-out group-hover:-rotate-6" />
    </span>
  );
}

function MenuDots({ open }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-2.5 grid-cols-2 gap-[2px] transition-transform duration-500 ease-out ${open ? "rotate-45" : ""}`}
    >
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="size-1 rounded-[1px] bg-primary-text" />
      ))}
    </span>
  );
}

function Header() {
  const headerRef = useRef(null);
  const shellRef = useRef(null);
  const panelRef = useRef(null);
  const overlayRef = useRef(null);
  const triggerRef = useRef(null);
  const hidden = useRef(false);
  const mounted = useRef(false);
  // How the menu was opened: "hover" (mouse) skips focus moves and scroll locking.
  const openedBy = useRef("click");
  const lastPointer = useRef("");
  const leaveTimer = useRef(0);
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();
  const lenis = useLenis();
  const { t, l } = useLanguage();

  // Hide on scroll down, reveal on scroll up.
  useLenis(
    ({ scroll, direction }) => {
      const shouldHide = !open && scroll > 120 && direction === 1;
      if (shouldHide === hidden.current) return;
      hidden.current = shouldHide;
      gsap.to(headerRef.current, { yPercent: shouldHide ? -110 : 0, duration: 0.6, ease: EASE.soft });
    },
    [open],
  );

  useGSAP(
    () => {
      gsap.set(panelRef.current, { height: 0 });
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-header-item]", {
          autoAlpha: 0,
          y: -12,
          duration: 1,
          ease: EASE.out,
          stagger: 0.06,
          delay: 1.1,
        });
      });
    },
    { scope: headerRef },
  );

  // Expand the pill into the panel (width first, then height), and collapse in reverse.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const shell = shellRef.current;
    const panel = panelRef.current;
    const items = panel.querySelectorAll("[data-menu-item]");
    const speed = window.matchMedia(MQ.reduce).matches ? 0 : 1;
    gsap.killTweensOf([shell, panel, overlayRef.current, ...items]);

    if (open) {
      const width = Math.min(PANEL_WIDTH, window.innerWidth - VIEWPORT_GUTTER);
      // Keep overflow hidden while the height and items animate, so no scrollbar flashes in.
      gsap.set(panel, { visibility: "visible", overflowY: "hidden" });
      gsap.to(overlayRef.current, { autoAlpha: 1, duration: 0.5 * speed, ease: EASE.soft });
      const tl = gsap
        .timeline({ defaults: { ease: EASE.inOut } })
        .to(shell, { width, duration: 0.55 * speed })
        .to(panel, { height: "auto", duration: 0.7 * speed }, "-=0.2")
        .fromTo(
          items,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.7 * speed, ease: EASE.out, stagger: 0.05 },
          "-=0.45",
        )
        // Re-enable scrolling only once settled (needed when the panel hits its max height).
        .set(panel, { overflowY: "auto" });
      if (openedBy.current !== "hover") {
        lenis?.stop();
        // Focus only once the items are visible: a visibility:hidden link cannot take focus.
        tl.call(() => panel.querySelector("a")?.focus({ preventScroll: true }));
      }
    } else {
      gsap.set(panel, { overflowY: "hidden" });
      gsap.to(overlayRef.current, { autoAlpha: 0, duration: 0.4 * speed, ease: EASE.soft });
      gsap
        .timeline({ defaults: { ease: EASE.inOut } })
        .to(items, { autoAlpha: 0, duration: 0.2 * speed })
        .to(panel, { height: 0, duration: 0.5 * speed }, 0)
        .set(panel, { visibility: "hidden" })
        .to(shell, { width: "auto", duration: 0.45 * speed }, "-=0.1");
      lenis?.start();
    }
  }, [open, lenis]);

  const close = useCallback(() => {
    setOpen(false);
    if (openedBy.current !== "hover") triggerRef.current?.focus({ preventScroll: true });
  }, []);

  // Mouse users open the menu on hover; touch and keyboard keep the click toggle.
  const canHover = () => window.matchMedia(MQ.finePointer).matches;

  const onShellEnter = (e) => {
    if (e.pointerType !== "mouse" || !canHover()) return;
    clearTimeout(leaveTimer.current);
    openedBy.current = "hover";
    setOpen(true);
  };

  const onShellLeave = (e) => {
    if (e.pointerType !== "mouse" || openedBy.current !== "hover") return;
    // Short grace period so brushing past the edge does not snap the panel shut.
    leaveTimer.current = setTimeout(() => setOpen(false), 180);
  };

  const onTriggerClick = () => {
    const viaMouse = lastPointer.current === "mouse";
    lastPointer.current = "";
    if (viaMouse && canHover()) return; // hover already handles mouse users
    if (open) return close();
    openedBy.current = "click";
    setOpen(true);
  };

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const go = (e, href) => {
    setOpen(false);
    scrollTo(e, href);
  };

  return (
    <header ref={headerRef} data-site-header className="fixed inset-x-0 top-0 z-[100]">
      {/* Soft scrim keeps the bar legible over monumental type without a hard edge. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/85 via-background/40 to-transparent" />

      {/* Dims the page while the menu is open; clicking it closes the menu.
          Absolute (not fixed): the header carries a transform, which would trap a fixed child. */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        onClick={close}
        className="invisible absolute inset-x-0 top-0 h-lvh bg-black/50 opacity-0 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex items-center justify-between px-5 py-5 md:px-10 md:py-6">
        <a
          href="#top"
          data-header-item
          onClick={(e) => go(e, "#top")}
          className="flex items-center gap-2 text-sm font-medium text-primary-text transition-colors duration-300"
          aria-label={t("header.home", { brand: site.brand })}
        >
          <Logo />
          <span className="hidden sm:inline">{site.brand}</span>
        </a>

        <div data-header-item className="flex items-center gap-5">
          <LangSwitch />
          <div className="hidden md:block">
          <Magnetic>
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="inline-flex items-center gap-2 rounded-full bg-primary-text px-5 py-2.5 text-sm font-medium text-background transition-colors duration-300 hover:bg-accent-hover"
            >
              {t("header.cta")}
            </a>
          </Magnetic>
          </div>
        </div>
      </div>

      {/* Centre menu: a pill that expands into the navigation panel. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center pt-[7px] md:pt-[19px]">
        <div
          ref={shellRef}
          data-header-item
          onPointerEnter={onShellEnter}
          onPointerLeave={onShellLeave}
          className="theme-dark pointer-events-auto max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-2xl border border-white/[0.06] bg-[#141414]/95 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          <button
            ref={triggerRef}
            type="button"
            onPointerDown={(e) => (lastPointer.current = e.pointerType)}
            onClick={onTriggerClick}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t("header.close") : t("header.open")}
            className="flex h-12 w-full items-center justify-center gap-6 whitespace-nowrap px-5 md:gap-10"
          >
            <span className="flex items-center gap-2.5 text-[15px] font-medium text-primary-text">
              <MenuDots open={open} />
              {open ? site.brand : t("header.menu")}
            </span>
            <span className="hidden text-[13px] text-secondary-text sm:inline">{l(site.availability)}</span>
          </button>

          <nav
            id="site-menu"
            ref={panelRef}
            aria-label={t("header.nav")}
            aria-hidden={!open}
            data-lenis-prevent
            className="invisible w-0 min-w-full max-h-[calc(100svh-5.5rem)] overflow-y-auto overscroll-contain"
          >
            <ul className="border-t border-white/[0.06]">
              {site.nav.map((item) => (
                <li key={item.href} data-menu-item className="border-b border-white/[0.06]">
                  <a
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => go(e, item.href)}
                    className="group flex items-center justify-between gap-6 py-3 pl-5 pr-3 transition-colors duration-300 hover:bg-white/[0.025]"
                  >
                    <span className="text-[1.75rem] leading-none tracking-[-0.02em] text-primary-text transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                      {l(item.label)}
                    </span>
                    <MenuThumb href={item.href} />
                  </a>
                </li>
              ))}
            </ul>

            <div data-menu-item className="px-5 pb-5 pt-6">
              <p className="mb-3 text-xs text-secondary-text">{t("header.social")}</p>
              <ul className="flex flex-col gap-1 text-[15px] font-medium text-primary-text">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={open ? 0 : -1}
                      className="group inline-flex items-center gap-1 transition-colors duration-300 hover:text-accent-hover"
                    >
                      {social.label}
                      <ArrowUpRight size={14} className="opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    tabIndex={open ? 0 : -1}
                    className="transition-colors duration-300 hover:text-accent-hover"
                  >
                    {t("header.email")}
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
