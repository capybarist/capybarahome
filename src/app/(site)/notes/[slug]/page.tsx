import type { Metadata } from "next";
import { NoteArticle, noteMetadata, noteParams } from "@/components/Notes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => noteParams("en");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return noteMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <NoteArticle lang="en" slug={(await params).slug} />;
}
