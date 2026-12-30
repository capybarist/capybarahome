import type { Metadata } from "next";
import localFont from "next/font/local";
import { GAMES_URL } from "@/lib/games";

// Rounded display face: the games sub-brand is deliberately less serious
// than the corporate site.
const fredoka = localFont({ src: "./fonts/fredoka.woff2", variable: "--font-fredoka", weight: "500 700", display: "swap" });
// Pixel face for small labels (the "GAME LABS" tag of the lockup, eyebrows).
const silkscreen = localFont({ src: "./fonts/silkscreen.woff2", variable: "--font-pixel", weight: "400", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Capybara Game Labs — Small games, big smiles" },
  description: "Casual games made by Capybara Labs. Play Don't Wake Grumbo and Parlor in your browser, or get Lumen Rise on the App Store and Google Play.",
  alternates: { canonical: GAMES_URL },
  icons: { icon: "/brand/capybara-games-mark.svg" },
  openGraph: {
    type: "website",
    url: GAMES_URL,
    siteName: "Capybara Game Labs",
    title: "Capybara Game Labs — Small games, big smiles",
    description: "Casual games made by Capybara Labs.",
  },
};

export const viewport = { themeColor: "#1d1442" };

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${fredoka.variable} ${silkscreen.variable} games-root flex-1 flex flex-col`}>{children}</div>;
}
