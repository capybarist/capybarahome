import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Every font is kept in the repo: next/font/google downloads it during the
// build, and a failed download breaks the deployment. These are the same latin
// files Google Fonts serves (OFL licence, next to each file).
const geist = localFont({ src: "./fonts/geist.woff2", variable: "--font-geist-sans", weight: "100 900", display: "swap" });
const geistMono = localFont({ src: "./fonts/geist-mono.woff2", variable: "--font-geist-mono", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Capybara Labs — Custom software & applied AI", template: "%s | Capybara Labs" },
  description: "Custom software and applied AI for companies: AI automation, custom agents, software development and system integration. Makers of Acquis, Tribu, Yokufy, HIVE and Reagent Lab.",
  metadataBase: new URL("https://www.capybaralabs.tech"),
  // Every page names its own address on www as the good one: the same site also
  // answers at capylanding.vercel.app. "./" is the path of the page being served.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "https://www.capybaralabs.tech",
    title: "Capybara Labs — Custom software & applied AI",
    description: "Custom software and applied AI for companies.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  // Shows Google that the site is ours (AdSense). No script and no cookies.
  other: { "google-adsense-account": "ca-pub-3082907269035133" },
  twitter: { card: "summary_large_image", creator: "@capybaraitech" },
};

export const viewport = { themeColor: "#17140f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <Providers>
          {/* The corporate header/footer live in (site)/layout.tsx; the games
              landing (/games, served at games.capybaralabs.tech) has its own shell. */}
          {children}
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
