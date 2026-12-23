// The games published under the Capybara Game Labs sub-brand
// (games.capybaralabs.tech), shown on its own playful landing. The sub-brand
// itself is listed with the other products in lib/projects.ts.

export type GameStatus = "coming-soon" | "live";

export interface Game {
  slug: string;
  name: { en: string; es: string };
  status: GameStatus;
  /** Main colour of the game's card and glow. */
  color: string;
  /** Second colour for gradients. */
  color2: string;
  pitch: { en: string; es: string };
  body: { en: string; es: string };
  /** Genre / platform chips. */
  tags: { en: string; es: string }[];
  /** Looping, silent trailer per language (mp4 under /public/games/<slug>/). Without one, the card shows an animated placeholder. */
  video?: { en: string; es: string };
  /** Poster frame for the video (its first frame, so there is no jump when it starts), per language. */
  poster?: { en: string; es: string };
  /** Web version. It gets the main button, above the stores. */
  play?: string;
  /** Small print under the play button. */
  playNote?: { en: string; es: string };
  /** When the missing store versions arrive ("In January"). Without it, the store buttons say "soon". */
  launch?: { en: string; es: string };
  /** App icon (square PNG). */
  icon?: string;
  appStore?: string;
  googlePlay?: string;
  privacy?: string;
  support?: string;
}

// Where Don't Wake Grumbo is played (Vercel project monstruo-prototipo).
const GRUMBO_URL = "https://grumbo.capybaralabs.tech";

export const GAMES: Game[] = [
  {
    slug: "grumbo",
    name: { en: "Don't Wake Grumbo", es: "No despiertes a Grumbo" },
    status: "live",
    color: "#4fd6bd",
    color2: "#ff6b35",
    pitch: {
      en: "Do the dare. Don't make a sound.",
      es: "Haz el reto. No hagas ni un ruido.",
    },
    body: {
      en: "Grumbo is asleep and hears everything. Open a bag of chips or a can right next to him without waking him up. Every turn is recorded with your camera, so you end up with a video of the exact moment it all goes wrong. Play solo or with friends.",
      es: "Grumbo duerme y lo oye todo. Abre una bolsa de patatas o una lata a su lado sin despertarlo. Cada turno se graba con tu cámara, así que te llevas el vídeo del momento exacto en que todo sale mal. Para jugar a solas o con amigos.",
    },
    tags: [
      { en: "Party", es: "Fiesta" },
      { en: "Dares", es: "Retos" },
      { en: "Free, in your browser", es: "Gratis, en el navegador" },
    ],
    video: { en: "/games/grumbo/trailer-en.mp4", es: "/games/grumbo/trailer-es.mp4" },
    poster: { en: "/games/grumbo/poster-en.jpg", es: "/games/grumbo/poster-es.jpg" },
    icon: "/games/grumbo/icon.png",
    play: GRUMBO_URL,
    playNote: {
      en: "Nothing to install. It uses your microphone and camera, and your videos stay on your device.",
      es: "Sin instalar nada. Usa el micrófono y la cámara, y los vídeos se quedan en tu dispositivo.",
    },
    launch: { en: "In January", es: "En enero" },
  },
  {
    slug: "lumen-rise",
    name: { en: "Lumen Rise", es: "Lumen Rise" },
    status: "live",
    color: "#3ee8f2",
    color2: "#ffc94d",
    pitch: {
      en: "Match, ignite and launch light to the surface",
      es: "Alinea, enciende y lanza la luz hacia la superficie",
    },
    body: {
      en: "Glowing lumens keep sinking to the ocean floor. Line up three to ignite them and launch them upward, then match again mid-flight to chain combos. Eight depth zones, an endless mode and a daily challenge.",
      es: "Los lúmenes caen sin parar al fondo del mar. Alinea tres iguales para encenderlos y lanzarlos hacia arriba, y vuelve a alinear en pleno vuelo para encadenar. Ocho zonas de profundidad, modo infinito y reto diario.",
    },
    tags: [
      { en: "Puzzle", es: "Puzle" },
      { en: "Arcade", es: "Arcade" },
      { en: "iOS & Android", es: "iOS y Android" },
    ],
    video: { en: "/games/lumen-rise/trailer-en.mp4", es: "/games/lumen-rise/trailer-es.mp4" },
    poster: { en: "/games/lumen-rise/poster-en.jpg", es: "/games/lumen-rise/poster-es.jpg" },
    icon: "/games/lumen-rise/icon.png",
    googlePlay: "https://play.google.com/store/apps/details?id=tech.capybaralabs.lumenrise",
    appStore: "https://apps.apple.com/app/id6833409564",
    privacy: "https://www.capybaralabs.tech/lumen-rise/privacidad",
    support: "https://www.capybaralabs.tech/lumen-rise/soporte",
  },
];

export const GAMES_URL = "https://games.capybaralabs.tech";
