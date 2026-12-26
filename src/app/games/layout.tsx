import type { Metadata } from "next";
import { Fredoka, Silkscreen } from "next/font/google";
import { GAMES_URL } from "@/lib/games";

// Rounded display face: the games sub-brand is deliberately less serious
// than the corporate site.
const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-fredoka" });
// Pixel face for small labels (the "GAME LABS" tag of the lockup, eyebrows).
const silkscreen = Silkscreen({ subsets: ["latin"], weight: ["400"], variable: "--font-pixel" });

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
