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
  /** When the missing store versions arrive ("In January"). Without it, the store buttons say "soon", or are left out if the game has a web version. */
  launch?: { en: string; es: string };
  /** App icon (square PNG). */
  icon?: string;
  appStore?: string;
  googlePlay?: string;
  privacy?: string;
  support?: string;
}

// Don't Wake Grumbo's public address. It redirects to grumbo.capybaralabs.tech (Vercel project grumbo).
const GRUMBO_URL = "https://playgrumbo.app";
// Where Parlor is played (its own server, repo capybarist/parlor).
const PARLOR_URL = "https://parlor.capybaralabs.tech";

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
    googlePlay: "https://play.google.com/store/apps/details?id=tech.capybaralabs.grumbo",
  },
  {
    slug: "parlor",
    name: { en: "Parlor", es: "Parlor" },
    status: "live",
    color: "#ffc928",
    color2: "#ff4b3e",
    pitch: {
      en: "The game show in your living room",
      es: "El concurso de vuestro salón",
    },
    body: {
      en: "A hundred party games in one place: trivia, drawing, words, reflexes, board games, bluffing and even a murder to solve. Everyone plays from their own phone, and you can put the show on the TV. Two of you are enough to start, and up to eight can play.",
      es: "Cien juegos de grupo en un mismo sitio: preguntas, dibujo, palabras, reflejos, tablero, faroles y hasta un crimen por resolver. Cada uno juega desde su móvil y, si queréis, el concurso se ve en la tele. Con dos personas ya se puede empezar, y caben hasta ocho.",
    },
    tags: [
      { en: "Party", es: "Fiesta" },
      { en: "20 free games", es: "20 juegos gratis" },
      { en: "In your browser", es: "En el navegador" },
    ],
    video: { en: "/games/parlor/trailer-en.mp4", es: "/games/parlor/trailer-es.mp4" },
    poster: { en: "/games/parlor/poster-en.jpg", es: "/games/parlor/poster-es.jpg" },
    icon: "/games/parlor/icon.png",
    play: PARLOR_URL,
    playNote: {
      en: "Nothing to install. Create a room, share the code and play 20 games for free. A single payment by the host opens all 100, and guests never pay.",
      es: "Sin instalar nada. Crea una sala, comparte el código y juega gratis a 20 juegos. Con un pago único del anfitrión se abren los 100, y los invitados nunca pagan.",
    },
    privacy: `${PARLOR_URL}/privacy.html`,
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
