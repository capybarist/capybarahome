import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";

const PAGES = ["/", "/products", "/lumen-rise/privacidad", "/lumen-rise/soporte", "/privacy", "/legal"];

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = PROJECTS.flatMap((p) => (p.page ? [p.page] : []));
  return [...PAGES, ...projects].map((path) => ({ url: `https://www.capybaralabs.tech${path}` }));
}
