import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NOTES, findNote, noteHref, NOTES_PATH, type Note, type NoteLang } from "@/lib/notes";

const GRUMBO_URL = "https://playgrumbo.app";

const COPY = {
  en: {
    title: "Notes",
    heading: "How we make our games",
    lead: "What we learned building Don't Wake Grumbo, a party game that listens to you: what worked, what didn't and why.",
    all: "All notes",
    more: "Keep reading",
    play: "Play Don't Wake Grumbo",
    playNote: "Free, in your browser. You need a microphone and somebody willing to look silly.",
    other: "Leer en español",
    locale: "en-US",
  },
  es: {
    title: "Notas",
    heading: "Cómo hacemos nuestros juegos",
    lead: "Lo que hemos aprendido haciendo No despiertes a Grumbo, un juego de fiesta que te escucha: qué funcionó, qué no y por qué.",
    all: "Todas las notas",
    more: "Sigue leyendo",
    play: "Jugar a No despiertes a Grumbo",
    playNote: "Gratis, en el navegador. Hace falta un micrófono y alguien con ganas de hacer el ridículo.",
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
        <a href={GRUMBO_URL} className="inline-flex rounded-full bg-[var(--ink)] text-[var(--bg)] font-medium text-sm px-6 py-3 hover:bg-[var(--plum)] transition-colors">{copy.play}</a>
        <p className="mt-3 text-sm text-[var(--muted)]">{copy.playNote}</p>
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
