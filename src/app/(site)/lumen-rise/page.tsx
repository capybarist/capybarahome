import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { GAMES } from "@/lib/games";

// Smart link for social bios and video descriptions: capybaralabs.tech/lumen-rise
// sends iPhones/iPads to the App Store and Android phones to Google Play.
// Anything else (a computer) sees both store buttons.

const game = GAMES.find((g) => g.slug === "lumen-rise")!;
const APP_STORE = game.appStore!;
const GOOGLE_PLAY = game.googlePlay!;

export const metadata: Metadata = {
  title: "Lumen Rise — Free on App Store & Google Play",
  description: "Lumen Rise, a glowing ocean puzzle by Capybara Labs. Free on iOS and Android.",
  openGraph: {
    title: "Lumen Rise — Free on App Store & Google Play",
    description: "Match, ignite and launch light to the surface. Free on iOS and Android.",
    images: ["/games/lumen-rise/poster-en.jpg"],
  },
};

function storeFor(userAgent: string): string | null {
  // iPadOS Safari can report itself as a Mac; those visitors get the buttons.
  if (/iPhone|iPad|iPod/i.test(userAgent)) return APP_STORE;
  if (/Android/i.test(userAgent)) return GOOGLE_PLAY;
  return null;
}

export default async function LumenRiseLink() {
  const userAgent = (await headers()).get("user-agent") ?? "";
  const store = storeFor(userAgent);
  if (store) redirect(store);

  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-6 px-6 py-20 text-center">
      <Image
        src={game.icon!}
        alt="Lumen Rise icon"
        width={160}
        height={160}
        className="rounded-[36px] shadow-lg"
        priority
      />
      <h1 className="text-4xl font-bold">Lumen Rise</h1>
      <p className="text-lg opacity-80">{game.pitch.en}. Free on iOS and Android.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <a
          href={APP_STORE}
          className="rounded-full bg-black px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          Download on the App Store
        </a>
        <a
          href={GOOGLE_PLAY}
          className="rounded-full bg-black px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          Get it on Google Play
        </a>
      </div>
    </section>
  );
}
