"use client";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowUpRight, Play, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { GAMES, type Game } from "@/lib/games";
import { NOTES_PATH } from "@/lib/notes";
import { GamesLockup } from "@/components/GamesMark";
import { CapybaraMark } from "@/components/CapybaraMark";

const MAIN_SITE = "https://www.capybaralabs.tech";

// The games are the page: a slim header, and right under it one full-height
// panel per game, each painted in the colours of its own world.
export function GamesLanding() {
  const { lang } = useI18n();
  const en = lang === "en";

  return (
    <div className="flex-1 flex flex-col bg-[var(--g-night)] text-[var(--g-cream)]">
      <header className="px-5 lg:px-8 py-3 lg:py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <GamesLockup markClass="h-10 w-10" />
        <a href={MAIN_SITE} className="group inline-flex items-center gap-2 py-2 text-sm text-[var(--g-cream-2)] hover:text-white transition-colors lg:order-last">
          <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
          <CapybaraMark className="h-4 w-auto text-[#c4a9ec]" />
          <span className="font-semibold text-white">capybara <span className="text-[#c4a9ec]">labs</span></span>
        </a>
        <h1 className="font-games w-full lg:w-auto text-xl lg:text-2xl leading-tight">
          {en ? <>Small games, <span className="text-[var(--g-sun)]">big smiles.</span></>
              : <>Juegos pequeños, <span className="text-[var(--g-sun)]">sonrisas grandes.</span></>}
        </h1>
      </header>

      <main className="grid lg:flex-1 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_1fr]">
        {GAMES.map((game) => <GamePanel key={game.slug} game={game} en={en} />)}
      </main>

      <footer className="px-5 lg:px-8 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-x-8 gap-y-4 text-sm text-[var(--g-cream-2)]">
        <p>
          {en ? "More games on the way. Want to know first? Write to " : "Hay más juegos en camino. ¿Quieres enterarte el primero? Escribe a "}
          <a href="mailto:info@capybaralabs.tech?subject=Capybara%20Game%20Labs" className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">info@capybaralabs.tech</a>
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={`${MAIN_SITE}${NOTES_PATH[lang]}`} className="inline-flex items-center gap-1 hover:text-white transition-colors">
            {en ? "How we make our games" : "Cómo hacemos nuestros juegos"} <ArrowUpRight size={15} />
          </a>
          <span className="text-[var(--g-cream-3)]">© {new Date().getFullYear()} Capybara Labs LLC</span>
        </div>
      </footer>
    </div>
  );
}

// ── Game panel ────────────────────────────────────────────────────────────────
// On a phone the trailer sits next to the name, with the buttons below. On a
// computer everything is stacked, and the rows are shared (subgrid) so that the
// buttons and trailers of all the panels line up.
function GamePanel({ game, en }: { game: Game; en: boolean }) {
  const name = en ? game.name.en : game.name.es;
  return (
    <article
      className="relative isolate overflow-hidden grid grid-cols-[1fr_auto] content-start gap-x-5 gap-y-4 px-5 py-6 sm:px-[max(1.25rem,calc(50vw-20rem))] lg:px-8 lg:py-8 lg:grid-cols-1 lg:row-span-4 lg:grid-rows-subgrid lg:gap-y-5"
      style={{ background: game.panel.ground, color: game.panel.ink }}>
      <PanelBackdrop slug={game.slug} />
      <div className="self-center lg:row-start-1 lg:self-start">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
          {game.icon && <img src={game.icon} alt="" className="h-12 w-12 lg:h-16 lg:w-16 rounded-xl lg:rounded-2xl" />}
          <h2 className="font-games text-[1.75rem] lg:text-[clamp(1.75rem,2.6vw,2.75rem)] leading-none text-balance">{name}</h2>
        </div>
        <p className="mt-3 lg:mt-4 text-lg lg:text-xl leading-snug font-medium text-balance">{en ? game.pitch.en : game.pitch.es}</p>
      </div>
      <div className="lg:row-start-3 lg:justify-self-center">
        <Trailer key={en ? "en" : "es"} game={game} en={en} />
      </div>
      <div className="col-span-full lg:row-start-2">
        <GameLinks game={game} en={en} />
      </div>
      <GameDetails game={game} en={en} />
    </article>
  );
}

function GameDetails({ game, en }: { game: Game; en: boolean }) {
  const facts = game.tags.map((t) => (en ? t.en : t.es));
  if (game.launch && !game.appStore) {
    const when = en ? game.launch.en : game.launch.es;
    facts.push(`iPhone ${when.charAt(0).toLowerCase()}${when.slice(1)}`);
  }
  const linkClass = "py-1 underline underline-offset-4 hover:no-underline";
  return (
    <div className="col-span-full lg:row-start-4 lg:w-full">
      <p className="text-sm font-medium">{facts.join(" · ")}</p>
      <details className="group mt-1">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-2 font-semibold [&::-webkit-details-marker]:hidden">
          <Plus size={18} className="transition-transform group-open:rotate-45" /> {en ? "About the game" : "Sobre el juego"}
        </summary>
        <div className="max-w-prose space-y-3 pt-1 leading-relaxed">
          <p>{en ? game.body.en : game.body.es}</p>
          {game.playNote && <p>{en ? game.playNote.en : game.playNote.es}</p>}
          {(game.privacy || game.support) && (
            <p className="flex gap-5 text-sm">
              {game.support && <a href={game.support} className={linkClass}>{en ? "Support" : "Soporte"}</a>}
              {game.privacy && <a href={game.privacy} className={linkClass}>{en ? "Privacy" : "Privacidad"}</a>}
            </p>
          )}
        </div>
      </details>
    </div>
  );
}

// ── Trailer: silent and looping, and only downloaded and played while on screen ─
function Trailer({ game, en }: { game: Game; en: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      // play() rejects if the browser blocks it (low power mode): the poster stays.
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} src={en ? game.video.en : game.video.es} poster={en ? game.poster.en : game.poster.es}
      muted loop playsInline preload="none" aria-label={`${en ? game.name.en : game.name.es}, ${en ? "trailer" : "tráiler"}`}
      className="aspect-[9/16] w-36 sm:w-48 lg:w-auto lg:h-[clamp(20rem,calc(100svh-24rem),38rem)] rounded-2xl lg:rounded-3xl bg-black object-cover border-4 border-[var(--g-night)]" />
  );
}

// ── Where to play: the browser first, then the stores that are already out ────
function GameLinks({ game, en }: { game: Game; en: boolean }) {
  const stores = [
    { name: "App Store", href: game.appStore, icon: <AppleIcon /> },
    { name: "Google Play", href: game.googlePlay, icon: <PlayIcon /> },
  ].filter((store) => store.href);
  const buttonClass = "inline-flex min-h-12 items-center gap-2 rounded-full px-4 whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0 transition-transform";
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
      {game.play && (
        <a href={game.play} className={`${buttonClass} bg-[var(--g-night)] text-white font-games text-lg lg:px-6`}>
          <Play size={18} fill="currentColor" /> {en ? "Play now" : "Jugar ahora"}
        </a>
      )}
      {stores.map((store) => (
        <a key={store.name} href={store.href} target="_blank" rel="noopener"
          className={`${buttonClass} font-semibold ${game.play ? "border-2 border-current" : "bg-[var(--g-cream)] text-[var(--g-night)]"}`}>
          {store.icon} {store.name}
        </a>
      ))}
    </div>
  );
}

// ── A hint of each game's world behind its panel ──────────────────────────────
function PanelBackdrop({ slug }: { slug: string }) {
  if (slug === "grumbo") {
    return (
      <div className="games-snore font-games" aria-hidden><span>z</span><span>z</span><span>Z</span></div>
    );
  }
  if (slug === "parlor") return <div className="games-rays" aria-hidden />;
  if (slug === "lumen-rise") {
    return (
      <div className="games-lumens" aria-hidden>
        {LUMENS.map((l) => (
          <span key={l.left} style={{ left: `${l.left}%`, width: l.size, height: l.size, animationDelay: `${l.delay}s`, animationDuration: `${l.time}s` }} />
        ))}
      </div>
    );
  }
  return null;
}

// Close to the edges, so that they do not pass behind the text.
const LUMENS = [
  { left: 1, size: 12, delay: 0, time: 11 }, { left: 3, size: 8, delay: -6, time: 9 },
  { left: 88, size: 10, delay: -3, time: 12 }, { left: 92, size: 9, delay: -8, time: 10 },
  { left: 95, size: 15, delay: -5, time: 13 },
];

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.31-.89-2.33-3.55zM14.18 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l9.5-9.7-9.5-9.7z" fill="#32bbff" />
      <path d="M16.3 8.8 5 2.4c-.5-.3-1-.3-1.4-.1l9.5 9.7 3.2-3.2z" fill="#3ad29f" />
      <path d="M16.3 15.2 13.1 12l-9.5 9.7c.4.2.9.2 1.4-.1l11.3-6.4z" fill="#f43249" />
      <path d="m20.2 10.9-3.9-2.1-3.2 3.2 3.2 3.2 3.9-2.2c1.1-.6 1.1-1.5 0-2.1z" fill="#ffd400" />
    </svg>
  );
}
