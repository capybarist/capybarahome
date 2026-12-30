import type { Metadata } from "next";

// The home page shows this same page, so search engines keep only the home's address.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function LabsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
