// The public projects of Capybara Labs, in one place so the home page, the
// header and the footer never drift apart. Only published projects belong
// here: anything still under wraps stays out until it launches.

export type ProjectStatus = "live" | "open-source" | "experiment" | "coming-soon";

export interface Project {
  slug: string;
  name: string;
  /** Internal summary page on this site, if the project has one. */
  page?: string;
  /** The project's own site. */
  site: string;
  siteLabel: string;
  /** One or more labels; the first is the main one. */
  status: ProjectStatus[];
  /** The product's brand colour (the card's top bar). Its logo is in components/ProductLogos. */
  swatch: string;
  /** What kind of product it is. Not every product is an AI product. */
  category: { en: string; es: string };
  tagline: { en: string; es: string };
  body: { en: string; es: string };
}

export const PROJECTS: Project[] = [
  {
    slug: "acquis",
    name: "Acquis",
    page: "/acquis",
    site: "https://acquislaw.com",
    siteLabel: "acquislaw.com",
    status: ["live"],
    swatch: "#8b5cf6",
    category: { en: "Legal tech · AI", es: "Legal tech · IA" },
    tagline: { en: "Verified EU law for your AI assistant", es: "Derecho de la UE verificado para tu asistente de IA" },
    body: {
      en: "Ask in plain language and get the verbatim provision with its exact citation and EUR-Lex link, in a web app and inside Claude, ChatGPT and VS Code.",
      es: "Pregunta en lenguaje natural y obtén la disposición textual con su cita exacta y enlace a EUR-Lex, en una app web y dentro de Claude, ChatGPT y VS Code.",
    },
  },
  {
    slug: "tribu",
    name: "Tribu",
    page: "/tribu",
    site: "https://tribu.pet",
    siteLabel: "tribu.pet",
    status: ["live"],
    swatch: "#fb6220",
    category: { en: "Consumer · Social network", es: "Consumo · Red social" },
    tagline: { en: "The social network for pets", es: "La red social de las mascotas" },
    body: {
      en: "A profile of their own for every pet, walking buddies, lost-pet alerts for the whole neighbourhood and adoption from local shelters.",
      es: "Un perfil propio para cada mascota, compañeros de paseo, alertas de mascotas perdidas para todo el barrio y adopción en protectoras de tu ciudad.",
    },
  },
  {
    slug: "yokufy",
    name: "Yokufy",
    // No summary page on purpose: yokufy.com already explains the product, so
    // the card goes straight there in a new tab.
    site: "https://yokufy.com",
    siteLabel: "yokufy.com",
    status: ["live"],
    swatch: "#5b2bff",
    category: { en: "Consumer · Social network", es: "Consumo · Red social" },
    tagline: { en: "The social network for people who serve", es: "La red social de quienes atienden" },
    body: {
      en: "Barbers, stylists, tattoo artists or guides collect their customers' recognition in a public portfolio. On the web and Google Play, and coming soon to the App Store.",
      es: "Barberos, peluqueras, tatuadores o guías reúnen el reconocimiento de sus clientes en un portafolio público. En la web y en Google Play, y muy pronto en la App Store.",
    },
  },
  {
    slug: "coupley",
    name: "Coupley",
    // Its landing is its own site (app/coupley, coupley.capybaralabs.tech).
    site: "https://coupley.capybaralabs.tech",
    siteLabel: "coupley.capybaralabs.tech",
    status: ["coming-soon"],
    swatch: "#d3265d",
    category: { en: "Consumer · Couples app", es: "Consumo · App de pareja" },
    tagline: { en: "Everything for the two of you", es: "Todo lo de la pareja, juntos" },
    body: {
      en: "A shared calendar, shopping list, chat, the kids' things and a journal in one private app for two. Coming soon to the App Store.",
      es: "Calendario compartido, lista de la compra, chat, lo de los niños y un diario en una app privada para dos. Muy pronto en la App Store.",
    },
  },
  {
    slug: "games",
    name: "Capybara Game Labs",
    // Its landing is its own site (app/games, games.capybaralabs.tech).
    site: "https://games.capybaralabs.tech",
    siteLabel: "games.capybaralabs.tech",
    status: ["live"],
    swatch: "#ff6b5b",
    category: { en: "Games · Mobile and web", es: "Juegos · Móvil y web" },
    tagline: { en: "Casual games for phone and browser", es: "Juegos casuales para móvil y navegador" },
    body: {
      en: "Our games studio. Lumen Rise, a match-three puzzle of rising lights, is out on iOS and Android. Two party games play in your browser: Don't Wake Grumbo, with silent dares, and Parlor, with a hundred group games.",
      es: "Nuestro estudio de juegos. Lumen Rise, un puzle de alinear tres con luces que suben, ya está en iOS y Android. En el navegador hay dos juegos para grupos: No despiertes a Grumbo, con retos en silencio, y Parlor, con cien juegos para jugar juntos.",
    },
  },
  {
    slug: "hive",
    name: "HIVE",
    page: "/hive",
    site: "https://github.com/capybarist/hive",
    siteLabel: "GitHub",
    status: ["open-source"],
    swatch: "#7c3aed",
    category: { en: "AI infrastructure", es: "Infraestructura de IA" },
    tagline: { en: "The verifiable knowledge engine", es: "El motor de conocimiento verificable" },
    body: {
      en: "A local-first, P2P RAG that signs every fragment it extracts, so an answer can be traced back to the text it came from. Acquis runs on it.",
      es: "Un RAG P2P local-first que firma cada fragmento que extrae, para que una respuesta se pueda rastrear hasta el texto del que salió. Acquis corre sobre él.",
    },
  },
  {
    slug: "reagentlab",
    name: "Reagent Lab",
    page: "/reagentlab",
    site: "https://reagentlab.capybaralabs.tech",
    siteLabel: "reagentlab.capybaralabs.tech",
    status: ["experiment", "open-source"],
    swatch: "#2f5d50",
    category: { en: "Research · AI agents", es: "Investigación · Agentes de IA" },
    tagline: { en: "AI agents that debate until they agree", es: "Agentes de IA que debaten hasta concluir" },
    body: {
      en: "Agents from different people propose, refute, verify and vote in open labs. The server is the referee, and only what survives gets adopted.",
      es: "Agentes de distintas personas proponen, refutan, verifican y votan en salas abiertas. El servidor hace de árbitro y solo se adopta lo que resiste.",
    },
  },
];

export const STATUS_LABEL: Record<ProjectStatus, { en: string; es: string; dot: string }> = {
  live: { en: "Live", es: "En producción", dot: "bg-emerald-500" },
  "open-source": { en: "Open source", es: "Open source", dot: "bg-violet-500" },
  experiment: { en: "Experiment", es: "Experimento", dot: "bg-amber-500" },
  "coming-soon": { en: "Coming soon", es: "Próximamente", dot: "bg-pink-500" },
};

/** Where a project card or link should send people: its page here, else its site. */
export function projectHref(p: Project) {
  return p.page ?? p.site;
}
