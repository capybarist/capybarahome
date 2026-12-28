import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { NOTES, NOTES_PATH, noteHref } from "@/lib/notes";

const PAGES = ["/", "/products", "/lumen-rise/privacidad", "/lumen-rise/soporte", "/privacy", "/legal"];

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = PROJECTS.flatMap((p) => (p.page ? [p.page] : []));
  const notes = [NOTES_PATH.en, NOTES_PATH.es, ...NOTES.flatMap((n) => [noteHref(n, "en"), noteHref(n, "es")])];
  return [
    ...[...PAGES, ...projects, ...notes].map((path) => ({ url: `https://www.capybaralabs.tech${path}` })),
    // Landings with their own address, served by this same project (next.config.ts).
    { url: "https://games.capybaralabs.tech/" },
    { url: "https://coupley.capybaralabs.tech/" },
  ];
}
