import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HIVE — The verifiable knowledge engine",
  description: "An open-source, local-first P2P RAG that signs every fragment it extracts, so an answer can be traced back to the text it came from.",
};

export default function HiveLayout({ children }: { children: React.ReactNode }) {
  return children;
}
