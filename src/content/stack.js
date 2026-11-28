// The stack, grouped by category and rendered as bento cards in the Techstack section.
// `stage` is a stable id (it picks the card's icon, layout and scene); `label` and
// `note` are localized `{ en, es }` pairs.
export const stack = [
  {
    stage: "Design",
    label: { en: "Design", es: "Diseño" },
    note: {
      en: "Layout, rhythm and type before a single line of code.",
      es: "Layout, ritmo y tipografía antes de escribir una sola línea de código.",
    },
    tools: ["Figma"],
  },
  {
    stage: "Develop",
    label: { en: "Develop", es: "Desarrollo" },
    note: {
      en: "Semantic structure, typed logic, component architecture.",
      es: "Estructura semántica, lógica tipada y arquitectura de componentes.",
    },
    tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    stage: "AI",
    label: { en: "AI", es: "IA" },
    note: {
      en: "Agents in the loop — reviewed, never blindly trusted.",
      es: "Agentes en el proceso: revisados, nunca aceptados a ciegas.",
    },
    tools: ["Claude Code", "OpenCode", "Antigravity"],
  },
  {
    stage: "Animate",
    label: { en: "Animate", es: "Animación" },
    note: {
      en: "Timelines, scroll choreography and interaction detail.",
      es: "Timelines, coreografía de scroll y detalle en la interacción.",
    },
    tools: ["GSAP"],
  },
  {
    stage: "Ship",
    label: { en: "Ship", es: "Lanzamiento" },
    note: {
      en: "Server logic, data and version control.",
      es: "Lógica de servidor, datos y control de versiones.",
    },
    tools: ["Node.js", "MySQL", "Git", "GitHub"],
  },
];
