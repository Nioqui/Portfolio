// Single source of truth for personal/brand content.
// Edit these values; every section reads from here. Text that changes with the
// language is a `{ en, es }` pair, read through `l()` from useLanguage().

export const site = {
  name: "Nicolás Leal",
  brand: "nicodev",
  wordmark: "NICODEV",
  role: { en: "Software Developer", es: "Desarrollador de software" },
  location: "Mendoza, Argentina",
  timeZone: "America/Argentina/Mendoza",

  // Short status shown next to the menu trigger.
  availability: { en: "Available for new projects", es: "Disponible para nuevos proyectos" },

  email: "nicolas.l-19@outlook.com",

  // WhatsApp in wa.me format: country code + number, digits only.
  // Argentine mobiles need the 9 after 54 for wa.me to open the chat.
  whatsapp: "5492615457696",
  whatsappMessage: {
    en: "Hi Nicolás! I'd like to talk about a project.",
    es: "¡Hola, Nicolás! Me gustaría hablar sobre un proyecto.",
  },

  socials: [
    { label: "GitHub", href: "https://github.com/Nioqui" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nicol%C3%A1s-leal-273b57234/" },
  ],

  nav: [
    { label: { en: "About", es: "Sobre mí" }, href: "#about" },
    { label: { en: "Stack", es: "Stack" }, href: "#stack" },
    { label: { en: "Work", es: "Proyectos" }, href: "#work" },
    { label: { en: "Contact", es: "Contacto" }, href: "#contact" },
  ],
};

export const hero = {
  statement: {
    en: [
      { text: "Crafting digital experiences that blend " },
      { text: "code", accent: true },
      { text: " with " },
      { text: "creativity", accent: true },
    ],
    es: [
      { text: "Creando experiencias digitales que combinan " },
      { text: "código", accent: true },
      { text: " con " },
      { text: "creatividad", accent: true },
    ],
  },
};

export const about = {
  statement: {
    en: [
      { text: "Building modern web experiences with " },
      { text: "creativity,", accent: true },
      { text: " motion and clean development." },
    ],
    es: [
      { text: "Construyo experiencias web modernas con " },
      { text: "creatividad,", accent: true },
      { text: " movimiento y desarrollo limpio." },
    ],
  },
  intro: {
    en: "Hi, I'm Nicolás, a software developer with 3+ years of experience building modern web experiences and exploring how things work behind the scenes.",
    es: "Hola, soy Nicolás, desarrollador de software con más de 3 años de experiencia creando experiencias web modernas y explorando cómo funcionan las cosas por dentro.",
  },
  approach: {
    en: "I work where design and engineering overlap. I care about typography as much as architecture, and about how an interface moves as much as how fast it loads.",
    es: "Trabajo donde se cruzan el diseño y la ingeniería. Me importa la tipografía tanto como la arquitectura, y cómo se mueve una interfaz tanto como lo rápido que carga.",
  },
  principles: {
    en: [
      { title: "Intention over decoration", body: "Every element has to earn its place on the screen." },
      { title: "Motion with a purpose", body: "Animation guides attention; it never competes for it." },
      { title: "Performance is design", body: "A beautiful interface that stutters is not finished." },
    ],
    es: [
      { title: "Intención sobre decoración", body: "Cada elemento tiene que ganarse su lugar en la pantalla." },
      { title: "Movimiento con propósito", body: "La animación guía la atención; nunca compite por ella." },
      { title: "El rendimiento es diseño", body: "Una interfaz hermosa que se traba no está terminada." },
    ],
  },
};
