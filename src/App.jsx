import SmoothScroll from "./components/layout/SmoothScroll";
import LightZone from "./components/layout/LightZone";
import { useLanguage } from "./i18n/context";
import GrainOverlay from "./components/GrainOverlay";
import Header from "./components/Header";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Techstack from "./components/sections/Techstack";
import Projects from "./components/sections/Projects";
import Footer from "./components/sections/Footer";

/**
 * Layering, back to front:
 *   z-10  Hero              — scrolls with the page, layers lag (parallax); owns the DarkVeil shader
 *   z-20  Sheet             — opaque layer holding every following section
 *   z-90+ Grain, header
 */
function App() {
  const { lang, t } = useLanguage();

  return (
    <SmoothScroll>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-primary-text focus:px-4 focus:py-2 focus:text-background"
      >
        {t("skip")}
      </a>

      <GrainOverlay />
      <Header />

      {/* Remount on language change: SplitText rewrites these headings' DOM, so React
          must not patch their text in place. Header keeps its state (it holds the switch). */}
      <Hero key={`hero-${lang}`} />
      <main key={`main-${lang}`} className="sheet relative z-20">
        <About />
        {/* From the stack down the page morphs into the light palette. */}
        <LightZone>
          <Techstack />
          <Projects />
          <Footer />
        </LightZone>
      </main>
    </SmoothScroll>
  );
}

export default App;
