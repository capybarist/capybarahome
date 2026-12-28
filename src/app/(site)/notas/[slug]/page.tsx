import type { Metadata } from "next";
import { NoteArticle, noteMetadata, noteParams } from "@/components/Notes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => noteParams("es");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return noteMetadata("es", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <NoteArticle lang="es" slug={(await params).slug} />;
}
