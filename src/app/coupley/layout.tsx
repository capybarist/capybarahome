import type { Metadata } from "next";
import localFont from "next/font/local";
import { COUPLEY_URL } from "@/lib/coupley";

// The app's own faces (copied from capybarist/coupley), so the landing looks
// like the app: Fraunces for headings, Inter for text.
const display = localFont({ src: "./fonts/fraunces.woff2", variable: "--font-coupley-display", weight: "100 900", display: "swap" });
const text = localFont({ src: "./fonts/inter.woff2", variable: "--font-coupley-text", weight: "400 700", display: "swap" });

const title = "Coupley — Todo lo de la pareja, juntos";
const description = "La app de la pareja: calendario compartido, lista de la compra, chat, lo de los niños y un diario, en un mismo sitio. Privada: solo para vosotros dos.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: COUPLEY_URL },
  icons: { icon: "/coupley/icon.svg", apple: "/coupley/icon.png" },
  openGraph: {
    type: "website",
    url: COUPLEY_URL,
    siteName: "Coupley",
    title,
    description,
    images: [{ url: "/coupley/es/og.jpg", width: 1200, height: 586 }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/coupley/es/og.jpg"] },
};

export const viewport = { themeColor: "#fff1f4" };

export default function CoupleyLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${text.variable} coupley-root flex-1 flex flex-col`}>{children}</div>;
}
