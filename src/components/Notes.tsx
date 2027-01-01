import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NOTES, findNote, noteHref, NOTES_PATH, type Note, type NoteLang, type NoteProduct } from "@/lib/notes";

/** What the button at the end of a note opens, and the line under it. */
const PRODUCTS: Record<NoteProduct, { url: string } & Record<NoteLang, { action: string; hint: string }>> = {
  grumbo: {
    url: "https://playgrumbo.app",
    en: { action: "Play Don't Wake Grumbo", hint: "Free, in your browser. You need a microphone and somebody willing to look silly." },
    es: { action: "Jugar a No despiertes a Grumbo", hint: "Gratis, en el navegador. Hace falta un micrófono y alguien con ganas de hacer el ridículo." },
  },
  parlor: {
    url: "https://parlor.capybaralabs.tech",
    en: { action: "Play Parlor", hint: "In your browser, with nothing to install. Twenty of its games, The Impostor included, are free." },
    es: { action: "Jugar a Parlor", hint: "En el navegador, sin instalar nada. Veinte de sus juegos, El impostor incluido, son gratis." },
  },
  "lumen-rise": {
    url: "/lumen-rise",
    en: { action: "Get Lumen Rise", hint: "Free on the App Store and Google Play, with ads and optional purchases." },
    es: { action: "Descargar Lumen Rise", hint: "Gratis en la App Store y en Google Play, con anuncios y compras opcionales." },
  },
  acquis: {
    url: "https://acquislaw.com",
    en: { action: "Try Acquis", hint: "On the web, and inside Claude, ChatGPT and VS Code." },
    es: { action: "Probar Acquis", hint: "En la web, y dentro de Claude, ChatGPT y VS Code." },
  },
  yokufy: {
    url: "https://yokufy.com",
    en: { action: "See Yokufy", hint: "Free for professionals. On the web, the App Store and Google Play." },
    es: { action: "Ver Yokufy", hint: "Gratis para los profesionales. En la web, en la App Store y en Google Play." },
  },
  reagentlab: {
    url: "https://reagentlab.capybaralabs.tech",
    en: { action: "Visit Reagent Lab", hint: "An open-source experiment. Anyone can read the rooms." },
    es: { action: "Entrar en Reagent Lab", hint: "Un experimento de código abierto. Cualquiera puede leer las salas." },
  },
  tribu: {
    url: "https://tribu.pet",
    en: { action: "Visit Tribu", hint: "The social network for pets. Free." },
    es: { action: "Entrar en Tribu", hint: "La red social de las mascotas. Gratis." },
  },
  coupley: {
    url: "https://coupley.capybaralabs.tech",
    en: { action: "See Coupley", hint: "A private app for couples. On the web and Google Play." },
    es: { action: "Ver Coupley", hint: "Una app privada para parejas. En la web y en Google Play." },
  },
  hive: {
    url: "/hive",
    en: { action: "How HIVE works", hint: "Open source, on GitHub and npm." },
    es: { action: "Cómo funciona HIVE", hint: "Código abierto, en GitHub y npm." },
  },
};

const COPY = {
  en: {
    title: "Notes",
    heading: "How we make our products",
    lead: "What we learn building our games and tools: what worked, what didn't and why.",
    all: "All notes",
    more: "Keep reading",
    other: "Leer en español",
    locale: "en-US",
  },
  es: {
    title: "Notas",
    heading: "Cómo hacemos nuestros productos",
    lead: "Lo que aprendemos haciendo nuestros juegos y herramientas: qué funcionó, qué no y por qué.",
    all: "Todas las notas",
    more: "Sigue leyendo",
    other: "Read in English",
    locale: "es-ES",
  },
} as const;

const otherLang = (lang: NoteLang): NoteLang => (lang === "en" ? "es" : "en");

function formatDate(note: Note, lang: NoteLang) {
  return new Intl.DateTimeFormat(COPY[lang].locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(note.date));
}

/** Tells search engines which address holds each language. */
const languageLinks = (canonical: string, en: string, es: string) => ({ canonical, languages: { en, es, "x-default": en } });

export function notesIndexMetadata(lang: NoteLang): Metadata {
  const { heading, lead } = COPY[lang];
  return {
    title: heading,
    description: lead,
    alternates: languageLinks(NOTES_PATH[lang], NOTES_PATH.en, NOTES_PATH.es),
    openGraph: { title: heading, description: lead, url: NOTES_PATH[lang], images: ["/og.png"] },
  };
}

export function noteMetadata(lang: NoteLang, slug: string): Metadata {
  const note = findNote(lang, slug);
  if (!note) return {};
  const { title, summary } = note[lang];
  const href = noteHref(note, lang);
  return {
    title,
    description: summary,
    alternates: languageLinks(href, noteHref(note, "en"), noteHref(note, "es")),
    openGraph: { type: "article", title, description: summary, url: href, publishedTime: note.date, images: ["/og.png"] },
  };
}

export const noteParams = (lang: NoteLang) => NOTES.map((n) => ({ slug: n[lang].slug }));

export function NotesIndex({ lang }: { lang: NoteLang }) {
  const copy = COPY[lang];
  return (
    <div lang={lang} className="mx-auto max-w-3xl px-4 sm:px-6 py-16 md:py-24">
      <div className="flex items-center justify-between mb-6">
        <p className="eyebrow">{copy.title}</p>
        <Link href={NOTES_PATH[otherLang(lang)]} hrefLang={otherLang(lang)} lang={otherLang(lang)} className="text-sm underline text-[var(--muted)]">{copy.other}</Link>
      </div>
      <h1 className="font-display text-4xl md:text-6xl text-[var(--ink)] leading-[1.02] mb-6">{copy.heading}</h1>
      <p className="text-lg text-[var(--text-2)] mb-12">{copy.lead}</p>
      <ul>
        {NOTES.map((note) => (
          <li key={note.en.slug} className="border-t border-[var(--border)]">
            <Link href={noteHref(note, lang)} className="group block py-7">
              <h2 className="font-display text-2xl text-[var(--ink)] group-hover:text-[var(--plum)] transition-colors mb-2">{note[lang].title}</h2>
              <p className="text-[var(--muted)]">{note[lang].summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NoteArticle({ lang, slug }: { lang: NoteLang; slug: string }) {
  const note = findNote(lang, slug);
  if (!note) notFound();
  const copy = COPY[lang];
  const text = note[lang];
  const product = PRODUCTS[note.product];
  return (
    <article lang={lang} className="mx-auto max-w-2xl px-4 sm:px-6 py-16 md:py-24">
      <div className="flex items-center justify-between mb-8 text-sm text-[var(--muted)]">
        <Link href={NOTES_PATH[lang]} className="underline">{copy.all}</Link>
        <Link href={noteHref(note, otherLang(lang))} hrefLang={otherLang(lang)} lang={otherLang(lang)} className="underline">{copy.other}</Link>
      </div>
      <h1 className="font-display text-4xl md:text-5xl text-[var(--ink)] leading-[1.05] mb-4">{text.title}</h1>
      <p className="text-sm text-[var(--muted)] mb-10">
        Capybara Labs · <time dateTime={note.date}>{formatDate(note, lang)}</time>
      </p>
      <div className="text-lg leading-relaxed text-[var(--text-2)]">
        {text.intro.map((p) => <p key={p} className="mb-5">{p}</p>)}
        {text.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl text-[var(--ink)] mt-10 mb-4">{section.heading}</h2>
            {section.paragraphs.map((p) => <p key={p} className="mb-5">{p}</p>)}
          </section>
        ))}
      </div>
      <div className="mt-12 border-t border-[var(--border)] pt-8">
        <a href={product.url} className="inline-flex rounded-full bg-[var(--ink)] text-[var(--bg)] font-medium text-sm px-6 py-3 hover:bg-[var(--plum)] transition-colors">{product[lang].action}</a>
        <p className="mt-3 text-sm text-[var(--muted)]">{product[lang].hint}</p>
      </div>
      <nav className="mt-12" aria-label={copy.more}>
        <p className="eyebrow mb-4">{copy.more}</p>
        <ul className="space-y-3">
          {NOTES.filter((n) => n !== note).map((n) => (
            <li key={n.en.slug}><Link href={noteHref(n, lang)} className="underline text-[var(--ink)]">{n[lang].title}</Link></li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
