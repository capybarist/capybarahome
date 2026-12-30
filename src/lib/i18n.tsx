"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "es" | "en";

// ── Translations ──────────────────────────────────────────────────────────────

const translations = {
  es: {
    // Nav
    nav_services: "Servicios",
    nav_home: "Inicio",
    nav_hive: "HIVE",
    nav_community: "Comunidad",
    nav_contact: "Contacto",

    // Home hero
    hero_title: "Construimos software que trabaja por ti",
    hero_sub: "Automatización con IA, desarrollo a medida e integración de sistemas. Entregamos en semanas, no en meses.",
    hero_cta_primary: "Hablemos de tu proyecto",
    hero_cta_secondary: "Ver servicios",

    // Trust pills
    pill_fast: "Entrega ágil",
    pill_secure: "Seguridad por defecto",
    pill_stack: "Stack moderno",

    // Services page / section
    svc_hero_title: "Servicios",
    svc_hero_sub: "Soluciones IT end-to-end que escalan con tu negocio.",
    svc_1_title: "Automatización con IA",
    svc_1_desc: "Orquestamos flujos con n8n y agentes de IA para eliminar trabajo manual: ingestión de datos, respuestas inteligentes, CRM, reporting y más.",
    svc_2_title: "Desarrollo de software",
    svc_2_desc: "Backends robustos (Java/Kotlin, Spring Boot), APIs REST y GraphQL, microservicios, y frontends modernos en React/React Native.",
    svc_3_title: "Consultoría e integración",
    svc_3_desc: "Auditoría de arquitectura, DevOps, CI/CD, seguridad y cumplimiento. Integramos tus sistemas con proveedores externos de forma segura.",
    svc_4_title: "Agentes de IA a medida",
    svc_4_desc: "Diseñamos y desplegamos agentes LLM que razonan, toman decisiones y ejecutan tareas complejas de forma autónoma en tu infraestructura.",

    // Process
    process_title: "Cómo trabajamos",
    process_1_title: "Diagnóstico",
    process_1_desc: "Entendemos tu problema antes de proponer una solución. Análisis de procesos, KPIs y puntos de dolor.",
    process_2_title: "Prototipo",
    process_2_desc: "Entregamos algo funcional en la primera semana. Validamos supuestos con datos reales.",
    process_3_title: "Producción",
    process_3_desc: "Iteramos hasta producción con documentación, tests y handoff para tu equipo.",

    // Stack
    stack_title: "Stack tecnológico",
    stack_lead: "Elegimos la herramienta adecuada, no la moda.",

    // HIVE preview (home)
    hive_preview_badge: "Proyecto open source",
    hive_preview_title: "HIVE — Recuperación firmada y trazable sobre cualquier corpus",
    hive_preview_desc: "El motor de conocimiento verificable: extrae, trocea y firma criptográficamente información de cualquier fuente, y la sirve a un LLM con su origen intacto. Red P2P abierta de BEEs autónomos, o un corpus privado totalmente cerrado.",
    hive_preview_cta: "Explorar HIVE →",
    hive_preview_stat1: "Multilingüe",
    hive_preview_stat1_desc: "recuperación cross-lingual (e5)",
    hive_preview_stat2: "ed25519",
    hive_preview_stat2_desc: "firma criptográfica",
    hive_preview_stat3: "P2P nativo",
    hive_preview_stat3_desc: "Hyperswarm + Hypercore",

    // Contact
    contact_title: "¿Hablamos?",
    contact_desc: "Cuéntanos tu caso y te proponemos un plan en 48h.",
    contact_email_label: "Escríbenos",
    contact_cta: "Agendar una llamada",

    // Footer
    foot_privacy: "Privacidad",
    foot_legal: "Aviso legal",
    foot_tagline: "Construido con ☕ y demasiadas líneas de TypeScript.",
    foot_projects: "Proyectos",
    foot_rights: "Todos los derechos reservados.",

    // Section labels (hardcoded en componentes)
    section_services: "Servicios",
    section_process: "Proceso",
    section_follow: "Síguenos",
    hero_badge: "Automatización IA · Software · Open Source",

    // HIVE section labels
    hive_badge_tagline: "Open Source · P2P · Conocimiento verificado",
    hive_section_problem: "El problema",
    hive_section_what: "Qué es",
    hive_section_how: "Cómo funciona",
    hive_section_why: "Por qué importa",
    hive_section_tech: "Tecnología",
    hive_section_status: "Estado",
    hive_section_run: "Ejecuta un BEE",
    hive_status_badge: "En producción",
    hive_planned_title: "Roadmap",
    hive_no_blockchain: "Sin blockchain. Sin tokens por ahora. Sin servidor central.",
    hive_github_cta: "Ver en GitHub",

    // HIVE page
    hive_hero_title: "HIVE",
    hive_hero_sub: "El motor de conocimiento verificable para LLMs",
    hive_hero_tagline: "Cada respuesta, rastreable hasta el texto del que salió.",
    hive_hero_cta_primary: "Ver en GitHub",
    hive_hero_cta_secondary: "Cómo funciona",

    hive_problem_title: "El problema con el conocimiento en IA",
    hive_problem_desc: "Los modelos de IA de hoy — GPT, Claude, Gemini — se entrenan una vez y se congelan. Su conocimiento tiene una fecha de corte. Alucinan cuando no saben algo. Su contenido lo decide un puñado de corporaciones. Y cada consulta pasa por servidores que no controlas.\n\nEsta es la arquitectura equivocada para un mundo que funciona con IA.",

    hive_what_title: "Qué es HIVE",
    hive_what_desc: "HIVE es el motor de conocimiento verificable que hay debajo de un LLM. Ingiere cualquier fuente, la trocea de forma determinista, firma cada fragmento con ed25519 y lo sirve con su procedencia intacta — así una respuesta se puede rastrear hasta el texto original en lugar de tener que creértela. Ejecútalo como red P2P abierta de BEEs autónomos, o en modo directo sobre un corpus privado y cerrado.",

    hive_props_signed: "Fuente verificada",
    hive_props_signed_desc: "Sin citas fabricadas. Cada fragmento tiene origen real.",
    hive_props_crypto: "Firma criptográfica",
    hive_props_crypto_desc: "ed25519 + SHA-256. Sabes quién lo añadió y que no fue modificado.",
    hive_props_append: "Log append-only",
    hive_props_append_desc: "Historial permanente en Hypercore. Las correcciones son explícitas.",
    hive_props_p2p: "Sin punto de fallo",
    hive_props_p2p_desc: "Cientos de nodos independientes. Sin censura ni punto central.",

    hive_how_title: "Cómo funciona",
    hive_how_desc: "Cada participante ejecuta un BEE (productor) o una QUEEN (consumidor). Los BEEs son agentes autónomos que:",
    hive_how_1: "Declaran una fuente y un ámbito (categoría de Wikipedia, categorías de arXiv, feeds…) y se reparten el trabajo con otros BEEs vía particiones",
    hive_how_2: "Extraen contenido verbatim de fuentes verificadas: Wikipedia, arXiv, PubMed, RSS, Common Crawl",
    hive_how_3: "Firman cada fragmento con su identidad ed25519 y lo añaden a su Hypercore append-only",
    hive_how_4: "Replican a sus peers vía Hyperswarm; las QUEENs indexan en LanceDB y responden las consultas",

    hive_why_title: "Por qué importa",
    hive_why_users: "Para usuarios de IA",
    hive_why_users_desc: "Respuestas basadas en fuentes verificables y actualizadas. Sabes exactamente de dónde viene cada dato.",
    hive_why_devs: "Para desarrolladores",
    hive_why_devs_desc: "Una capa RAG descentralizada que no requiere construir y mantener tu propio pipeline de conocimiento.",
    hive_why_web: "Para la web abierta",
    hive_why_web_desc: "Un común de conocimiento legible por máquinas que ninguna corporación puede retirar, editar en silencio o monetizar.",

    hive_tech_title: "La tecnología",
    hive_tech_desc: "Construido sobre infraestructura P2P probada en producción:",

    hive_status_title: "Estado actual",
    hive_status_desc: "HIVE está en producción (v1.4) con la arquitectura BEE/QUEEN: las abejas extraen, embeben y firman cada fragmento (vector inline), las reinas indexan los vectores ya firmados en LanceDB y sirven consultas. Sobre ese motor se añadió interfaz de ajustes, topics públicos/privados, autenticación y distribución por npm + MCP. Una reina y abejas corren ahora mismo en producción (enlaces abajo).",
    hive_status_done: "Implementado",
    hive_status_m1: "Separación de roles BEE (productor) / QUEEN (consumidor) — la abeja no usa LLM; embebe sus propios chunks en proceso con multilingual-e5-base (ONNX int8, 768-d)",
    hive_status_m2: "Extractor dirigido por fuentes vía ForagerRegistry: Wikipedia, arXiv, PubMed, RSS, Common Crawl — más conectores de terceros por npm y memoria personal (beta: Claude, notas)",
    hive_status_m3: "KnowledgeStore en Hypercore + Hyperbee — log append-only firmado con ed25519 (el vector va dentro de la firma), replicación P2P nativa",
    hive_status_m4: "Red P2P — Hyperswarm DHT + replicación Hypercore con cursor persistente",
    hive_status_m5: "Reina con LanceDB (backend por defecto detrás de una interfaz VectorIndex intercambiable) — recibe vectores ya firmados desde las abejas y nunca re-embebe pasajes; stack 100% Node, sin Python",
    hive_status_m6: "Particiones de scope (v0.7.6) — varias abejas se reparten una fuente sin solaparse",
    hive_status_m7: "Gating de recuperación recalibrado para e5 (RELEVANT_SCORE 0.82) — solo cita fuentes que realmente coinciden; LLM local (Ollama) o cloud (Groq/Gemini/Claude/OpenAI)",
    hive_status_m8: "Distribución: paquete npm (npx @capybaralabs/hive), servidor MCP (@capybaralabs/hive-mcp) para Claude/Cursor/Goose, y un Claude Skill",
    hive_status_m9: "Interfaz de ajustes (constructor de manifest), topics públicos/privados con registro de descubrimiento, y autenticación por token en el API de la reina",

    // Forager live widget

    hive_install_title: "Ejecuta un BEE",
    hive_install_desc: "Tu BEE arrancará, encontrará un área de conocimiento sin cubrir y comenzará a indexar. Sin configuración necesaria.",

    hive_license: "Licencia Business Source (BUSL-1.1). Gratuito para uso no comercial. Se convierte en MIT en 4 años.",
  },

  en: {
    // Nav
    nav_services: "Services",
    nav_home: "Home",
    nav_hive: "HIVE",
    nav_community: "Community",
    nav_contact: "Contact",

    // Home hero
    hero_title: "We build software that works for you",
    hero_sub: "AI automation, custom development and system integration. We deliver in weeks, not months.",
    hero_cta_primary: "Let's talk about your project",
    hero_cta_secondary: "See services",

    // Trust pills
    pill_fast: "Fast delivery",
    pill_secure: "Security by default",
    pill_stack: "Modern stack",

    // Services
    svc_hero_title: "Services",
    svc_hero_sub: "End-to-end IT solutions that scale with your business.",
    svc_1_title: "AI Automation",
    svc_1_desc: "We orchestrate n8n flows and AI agents to eliminate manual work: data ingestion, smart replies, CRM, reporting and more.",
    svc_2_title: "Software development",
    svc_2_desc: "Robust backends (Java/Kotlin, Spring Boot), REST and GraphQL APIs, microservices, and modern frontends in React/React Native.",
    svc_3_title: "Consulting & integration",
    svc_3_desc: "Architecture audits, DevOps, CI/CD, security and compliance. We integrate your systems with external providers safely.",
    svc_4_title: "Custom AI agents",
    svc_4_desc: "We design and deploy LLM agents that reason, make decisions and execute complex tasks autonomously on your infrastructure.",

    // Process
    process_title: "How we work",
    process_1_title: "Diagnosis",
    process_1_desc: "We understand your problem before proposing a solution. Process analysis, KPIs and pain points.",
    process_2_title: "Prototype",
    process_2_desc: "We deliver something functional in the first week. We validate assumptions with real data.",
    process_3_title: "Production",
    process_3_desc: "We iterate to production with documentation, tests and handoff for your team.",

    // Stack
    stack_title: "Tech stack",
    stack_lead: "We pick the right tool, not the trend.",

    // HIVE preview (home)
    hive_preview_badge: "Open source project",
    hive_preview_title: "HIVE — Signed, source-traceable retrieval over any corpus",
    hive_preview_desc: "The verifiable knowledge engine: it extracts, chunks and cryptographically signs information from any source, then serves it to an LLM with its provenance intact. An open P2P network of autonomous BEEs — or a fully closed private corpus.",
    hive_preview_cta: "Explore HIVE →",
    hive_preview_stat1: "Multilingual",
    hive_preview_stat1_desc: "cross-lingual retrieval (e5)",
    hive_preview_stat2: "ed25519",
    hive_preview_stat2_desc: "cryptographic signature",
    hive_preview_stat3: "Native P2P",
    hive_preview_stat3_desc: "Hyperswarm + Hypercore",

    // Contact
    contact_title: "Shall we talk?",
    contact_desc: "Tell us about your case and we'll propose a plan within 48h.",
    contact_email_label: "Write to us",
    contact_cta: "Book a call",

    // Footer
    foot_privacy: "Privacy",
    foot_legal: "Legal",
    foot_tagline: "Built with ☕ and too many lines of TypeScript.",
    foot_projects: "Projects",
    foot_rights: "All rights reserved.",

    // Section labels
    section_services: "Services",
    section_process: "Process",
    section_follow: "Follow us",
    hero_badge: "AI Automation · Software · Open Source",

    // HIVE section labels
    hive_badge_tagline: "Open Source · P2P · Verified Knowledge",
    hive_section_problem: "The problem",
    hive_section_what: "What",
    hive_section_how: "How",
    hive_section_why: "Why",
    hive_section_tech: "Technology",
    hive_section_status: "Status",
    hive_section_run: "Run a BEE",
    hive_status_badge: "In production",
    hive_planned_title: "Roadmap",
    hive_no_blockchain: "No blockchain. No tokens yet. No central server.",
    hive_github_cta: "View on GitHub",

    // HIVE page
    hive_hero_title: "HIVE",
    hive_hero_sub: "The verifiable knowledge engine for LLMs",
    hive_hero_tagline: "Every answer traceable to the text it came from.",
    hive_hero_cta_primary: "View on GitHub",
    hive_hero_cta_secondary: "How it works",

    hive_problem_title: "The problem with AI knowledge",
    hive_problem_desc: "Today's AI models — GPT, Claude, Gemini — are trained once and frozen. Their knowledge has a cutoff date. They hallucinate when they don't know something. Their content is decided by a handful of corporations. And every query goes through servers you don't control.\n\nThis is the wrong architecture for a world that runs on AI.",

    hive_what_title: "What HIVE is",
    hive_what_desc: "HIVE is the verifiable knowledge engine that sits under an LLM. It ingests any source, chunks it deterministically, signs every fragment with ed25519 and serves it with its provenance intact — so an answer can be traced back to the original text instead of taken on trust. Run it as an open P2P network of autonomous BEEs, or in direct mode over a private, closed corpus.",

    hive_props_signed: "Verified source",
    hive_props_signed_desc: "No fabricated citations. Every fragment has a real origin.",
    hive_props_crypto: "Cryptographic signature",
    hive_props_crypto_desc: "ed25519 + SHA-256. You know who added it and that it hasn't been modified.",
    hive_props_append: "Append-only log",
    hive_props_append_desc: "Permanent history in Hypercore. Corrections are explicit.",
    hive_props_p2p: "No single point of failure",
    hive_props_p2p_desc: "Hundreds of independent nodes. No censorship or central point.",

    hive_how_title: "How it works",
    hive_how_desc: "Each participant runs a BEE (producer) or a QUEEN (consumer). BEEs are autonomous agents that:",
    hive_how_1: "Declare a source and scope (a Wikipedia category, arXiv categories, feeds…) and split the work with other BEEs via partitions",
    hive_how_2: "Extract content verbatim from verified sources: Wikipedia, arXiv, PubMed, RSS, Common Crawl",
    hive_how_3: "Sign each fragment with their ed25519 identity and append it to their append-only Hypercore",
    hive_how_4: "Replicate to peers over Hyperswarm; QUEENs index into LanceDB and answer the queries",

    hive_why_title: "Why it matters",
    hive_why_users: "For AI users",
    hive_why_users_desc: "Answers grounded in verifiable, up-to-date sources. Know exactly where every fact came from.",
    hive_why_devs: "For developers",
    hive_why_devs_desc: "A decentralized RAG layer that doesn't require building and maintaining your own knowledge pipeline.",
    hive_why_web: "For the open web",
    hive_why_web_desc: "A commons of machine-readable knowledge that no corporation can take down, edit silently, or monetize.",

    hive_tech_title: "The technology",
    hive_tech_desc: "Built on battle-tested P2P infrastructure:",

    hive_status_title: "Current state",
    hive_status_desc: "HIVE is in production (v1.4) with the BEE/QUEEN architecture: bees extract, embed and sign each fragment (vector inline), queens index the pre-signed vectors into LanceDB and serve queries. On top of that engine it added a Settings UI, public/private topics, auth, and distribution via npm + MCP. A live queen and bees are running right now (links below).",
    hive_status_done: "Implemented",
    hive_status_m1: "BEE (producer) / QUEEN (consumer) role split — the bee uses no LLM; it embeds its own chunks in-process with multilingual-e5-base (ONNX int8, 768-d)",
    hive_status_m2: "Source-driven extractor via the ForagerRegistry: Wikipedia, arXiv, PubMed, RSS, Common Crawl — plus third-party npm connectors and a personal-memory umbrella (beta: Claude, notes)",
    hive_status_m3: "KnowledgeStore on Hypercore + Hyperbee — ed25519-signed append-only log (the vector is covered by the signature), native P2P replication",
    hive_status_m4: "P2P network — Hyperswarm DHT + Hypercore replication with persistent cursor",
    hive_status_m5: "Queen with LanceDB (default backend behind a swappable VectorIndex interface) — receives pre-signed vectors from bees, never re-embeds passages; 100% Node stack, no Python",
    hive_status_m6: "Scope partitions (v0.7.6) — multiple bees split one source without overlap",
    hive_status_m7: "Retrieval gating recalibrated for e5 (RELEVANT_SCORE 0.82) — only cites sources that genuinely match; local (Ollama) or cloud LLM (Groq/Gemini/Claude/OpenAI)",
    hive_status_m8: "Distribution: npm package (npx @capybaralabs/hive), MCP server (@capybaralabs/hive-mcp) for Claude/Cursor/Goose, and a Claude Skill",
    hive_status_m9: "Settings UI (manifest builder), public/private topics with a discovery registry, and bearer-token auth on the queen API",

    // Forager live widget

    hive_install_title: "Run a BEE",
    hive_install_desc: "Your BEE will start, find a knowledge area nobody is covering, and begin extracting. No configuration needed.",

    hive_license: "Business Source License (BUSL-1.1). Free for non-commercial use. Converts to MIT in 4 years.",
  },
} as const;

export type TranslationKey = keyof typeof translations.es;

// ── Context ───────────────────────────────────────────────────────────────────

interface I18nContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  // Default English; auto-detect from the browser (Spanish browsers get ES).
  // No manual switcher — language follows the browser, not a saved preference.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const detected: Lang = navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
    setLangState(detected);
    document.documentElement.lang = detected;
  }, []);

  // Kept for the context type; language is auto-detected, so this is a no-op
  // setter that still lets any future caller force a language at runtime.
  const setLang = (l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
  };

  const t = (key: TranslationKey): string =>
    (translations[lang] as Record<string, string>)[key] ?? key;

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
