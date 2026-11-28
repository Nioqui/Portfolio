// Public assets must be prefixed with the deploy base (GitHub Pages serves under /<repo>/).
const BASE = import.meta.env.BASE_URL;

// Projects shown in the Work section.
//
// - `image`: an imported asset or a /public path prefixed with BASE_URL (e.g. `${BASE}projects/name.webp`, 4:3 works best).
//   Entries without an image get a generated typographic cover.
// - `href`: live site, repository or case study. Without it the row is not a link.
// - `imageFit: "contain"`: show the whole image (logos, badges) instead of cropping it.
// - `status`: optional label shown under the tags (e.g. "In development").
// - `role`, `description` and `status` are localized `{ en, es }` pairs.

export const projects = [
  {
    id: "agnet75",
    title: "agnet 75",
    role: { en: "Software Developer", es: "Desarrollador de software" },
    tags: ["React", "GSAP", "WebGL"],
    description: {
      en: "An immersive artist site for a music composer: a motion-driven experience that invites you into his universe of sound.",
      es: "Un sitio inmersivo para un compositor musical: una experiencia guiada por el movimiento que invita a entrar en su universo sonoro.",
    },
    href: "https://nioqui.github.io/Agnet75/",
    image: `${BASE}projects/agnetlogo.svg`,
    imageFit: "contain",
  },
  {
    id: "io",
    title: "i:o",
    role: { en: "Software Developer", es: "Desarrollador de software" },
    tags: ["Shaders", "Motion", "CSS"],
    description: {
      en: "An open-source generative ASCII background in WebGL, with chromatic aberration and liquify effects, ready to drop into any React project.",
      es: "Un fondo ASCII generativo y open source en WebGL, con aberración cromática y efectos de licuado, listo para sumar a cualquier proyecto de React.",
    },
    href: "https://nioqui.github.io/i-o/",
    image: `${BASE}projects/io.webp`,
  },
  {
    id: "bycocomelon",
    title: "bycocomelon",
    role: { en: "Software Developer", es: "Desarrollador de software" },
    tags: ["Next.js", "Tailwind CSS"],
    description: {
      en: "A brand-first site for a creative label, with editorial layouts, a soft visual identity and a frictionless mobile experience.",
      es: "Un sitio centrado en la marca para un sello creativo, con layouts editoriales, una identidad visual suave y una experiencia móvil sin fricción.",
    },
    href: null,
    image: `${BASE}projects/bycocomelon.webp`,
    imageFit: "contain",
  },
  {
    id: "gimpy",
    title: "gimpy",
    role: { en: "Software Developer", es: "Desarrollador de software" },
    tags: ["Node.js", "MySQL", "React"],
    description: {
      en: "A fullstack application with its own API and database, designed to keep complex data simple to manage.",
      es: "Una aplicación fullstack con su propia API y base de datos, pensada para que los datos complejos sean simples de gestionar.",
    },
    href: null,
    image: `${BASE}projects/gimpy.webp`,
    status: { en: "In development", es: "En desarrollo" },
  },
];
