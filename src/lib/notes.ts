// "Notes": articles about how we make our games. Each one exists in English
// (/notes/<slug>) and Spanish (/notas/<slug>), as real pages with their own
// address, so search engines and readers without JavaScript get the full text.

export type NoteLang = "en" | "es";

export interface NoteSection {
  heading: string;
  paragraphs: string[];
}

export interface NoteText {
  slug: string;
  title: string;
  summary: string;
  intro: string[];
  sections: NoteSection[];
}

export interface Note {
  /** ISO date of publication. */
  date: string;
  en: NoteText;
  es: NoteText;
}

/** Folder of each language's pages. */
export const NOTES_PATH: Record<NoteLang, string> = { en: "/notes", es: "/notas" };

export const noteHref = (note: Note, lang: NoteLang) => `${NOTES_PATH[lang]}/${note[lang].slug}`;

export const findNote = (lang: NoteLang, slug: string) => NOTES.find((n) => n[lang].slug === slug);

export const NOTES: Note[] = [
  {
    date: "2026-12-28",
    en: {
      slug: "teaching-a-game-to-listen",
      title: "Teaching a game to listen",
      summary: "How Don't Wake Grumbo decides that a noise was loud enough to wake a monster, and the mistakes that got us there.",
      intro: [
        "Don't Wake Grumbo is a party game with one rule: do something noisy without making noise. Open a bag of chips, sit down, blow your nose. A monster sleeps on the screen while the microphone listens, and if you are too loud, it wakes up.",
        "It sounds like a volume meter with a drawing on top. Our first version was exactly that, and it was unfair far too often. This is what we changed.",
      ],
      sections: [
        {
          heading: "Every room has its own silence",
          paragraphs: [
            "A fixed limit does not work. A kitchen with a fridge running is louder than a bedroom at night, so the same limit is impossible in one and trivial in the other. The game has to measure the room first and count from there.",
            "We take that measurement while you introduce your dare and during the countdown. At first we used everything the microphone heard in those seconds, and we found a funny problem: players talk. They explain what they are about to do, they joke, they rattle the bag to show it. All of that was being counted as the normal noise of the room, so the monster became harder to wake for the people who talked the most.",
            "Now the game looks for the quietest moment, a pause of about a third of a second between words, and never lets the room count as much louder than that. You can talk as much as you like before you start. The monster will not go deaf because of it.",
          ],
        },
        {
          heading: "Measuring from the room is not enough either",
          paragraphs: [
            "With the limit tied only to the room, a very quiet place became a trap. In near silence, a tiny whisper is far above the background, and the monster woke up to things nobody in the room could hear. One tester could not even breathe on the hardest level.",
            "So each level also has a floor. However quiet your room is, the limit never drops below a certain distance from a soft whisper. On Easy you can whisper safely. On Nightmare you had better not.",
          ],
        },
        {
          heading: "Short noises are the interesting ones",
          paragraphs: [
            "The best moments of the game are short: the click of a can, a coin on the table, a fork against a plate. They last a few hundredths of a second. If you average the sound over a long time, they disappear. If you look only at the loudest instant, a chip bag becomes impossible, because it is made of dozens of tiny crackles.",
            "We listen in both ways at once. One reading averages the last eighth of a second, which is close to how a sound level meter behaves on its fast setting. The other looks at the instant, but asks for a bit more volume before it counts. A gentle crackle is forgiven. A sharp crack wakes the monster immediately, however brief it is.",
            "There is one thing we do throw away: clicks shorter than a thousandth of a second or so, and stretches where the microphone sends no signal at all. Those are faults of the equipment, not noises you made.",
          ],
        },
        {
          heading: "It gets harder on purpose",
          paragraphs: [
            "After every full round, once everybody has played, the limit goes down by one decibel. It is a small step that nobody notices in a single turn, but it means a long game ends with people moving in slow motion. The four levels then set where that slope begins.",
            "If the monster ever wakes up and you are sure you were silent, press \"I didn't make a sound\". The turn does not count, and the game draws what the microphone measured in the last four seconds, with your room, your noise and the limit. Losing is easier to accept when you can see why.",
          ],
        },
      ],
    },
    es: {
      slug: "ensenar-a-un-juego-a-escuchar",
      title: "Enseñar a un juego a escuchar",
      summary: "Cómo decide No despiertes a Grumbo que un ruido basta para despertar a un monstruo, y los errores que nos llevaron hasta ahí.",
      intro: [
        "No despiertes a Grumbo es un juego de fiesta con una sola regla: haz algo ruidoso sin hacer ruido. Abre una bolsa de patatas, siéntate, suénate la nariz. Un monstruo duerme en la pantalla mientras el micrófono escucha y, si te pasas, se despierta.",
        "Parece un medidor de volumen con un dibujo encima. Nuestra primera versión era justo eso, y resultaba injusta demasiadas veces. Esto es lo que cambiamos.",
      ],
      sections: [
        {
          heading: "Cada sala tiene su propio silencio",
          paragraphs: [
            "Un límite fijo no sirve. Una cocina con la nevera en marcha suena más que un dormitorio de noche, así que el mismo límite es imposible en una y ridículo en el otro. El juego tiene que medir primero la sala y contar a partir de ahí.",
            "Esa medida se toma mientras presentas tu reto y durante la cuenta atrás. Al principio usábamos todo lo que oía el micrófono en esos segundos, y apareció un problema curioso: la gente habla. Explica lo que va a hacer, bromea, agita la bolsa para enseñarla. Todo eso contaba como ruido normal de la sala, y el monstruo era más difícil de despertar para quien más hablaba.",
            "Ahora el juego busca el momento más callado, una pausa de un tercio de segundo entre palabras, y no deja que la sala cuente como mucho más ruidosa que eso. Puedes hablar todo lo que quieras antes de empezar. El monstruo no se quedará sordo por ello.",
          ],
        },
        {
          heading: "Medir desde la sala tampoco basta",
          paragraphs: [
            "Con el límite atado solo a la sala, un sitio muy silencioso era una trampa. Casi en silencio, un susurro mínimo queda muy por encima del fondo, y el monstruo se despertaba con cosas que nadie allí podía oír. En el nivel más difícil, a una persona la delató su respiración.",
            "Por eso cada nivel tiene además un suelo. Por callada que esté tu sala, el límite nunca baja de cierta distancia respecto a un susurro flojo. En Fácil puedes susurrar tranquilamente. En Pesadilla, mejor que no.",
          ],
        },
        {
          heading: "Los ruidos cortos son los interesantes",
          paragraphs: [
            "Los mejores momentos del juego son breves: el clic de una lata, una moneda en la mesa, un tenedor contra el plato. Duran unas centésimas de segundo. Si haces la media de mucho rato, desaparecen. Si miras solo el instante más fuerte, una bolsa de patatas se vuelve imposible, porque está hecha de decenas de crujidos diminutos.",
            "Escuchamos de las dos maneras a la vez. Una medida hace la media del último octavo de segundo, parecido a lo que hace un sonómetro en su modo rápido. La otra mira el instante, pero pide algo más de volumen para contar. Un crujido suave se perdona. Un chasquido seco despierta al monstruo en el acto, por corto que sea.",
            "Solo descartamos una cosa: las chispas de una milésima de segundo y los trozos en los que el micrófono no manda señal. Son fallos del aparato, no ruidos tuyos.",
          ],
        },
        {
          heading: "Se complica a propósito",
          paragraphs: [
            "Después de cada ronda completa, cuando han jugado todos, el límite baja un decibelio. Es un paso pequeño que nadie nota en un turno, pero hace que las partidas largas acaben con gente moviéndose a cámara lenta. Los cuatro niveles deciden dónde empieza esa cuesta.",
            "Si el monstruo se despierta y tienes claro que estabas en silencio, pulsa «No he hecho ruido». El turno no cuenta y el juego dibuja lo que midió el micrófono en los últimos cuatro segundos, con tu sala, tu ruido y el límite. Se pierde de mejor gana cuando se ve por qué.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-28",
    en: {
      slug: "four-monsters-four-ears",
      title: "Four monsters, four pairs of ears",
      summary: "Making characters that play differently, not just look different, by changing which part of a sound reaches them.",
      intro: [
        "Grumbo has three friends: Vampi, Roco and Boing. It would have been easy to give them new colors and a different roar and call it a day. We wanted choosing a monster to change what you can get away with.",
      ],
      sections: [
        {
          heading: "Same limits, different hearing",
          paragraphs: [
            "All four monsters share the same noise limits. What changes is which part of the sound gets through to them. Grumbo hears everything. Vampi hears high sounds, like a whistle, keys or a crinkling bag. Roco hears low ones: footsteps, a thump on the table, a deep voice. Boing ignores anything that goes on for a while and reacts only to sharp bangs, like a clap or a door.",
            "Because each of them only loses information compared to Grumbo, none can be more sensitive than he is. That made the game much easier to balance: we tuned one ear carefully, and the other three are that ear with something missing.",
          ],
        },
        {
          heading: "Speech is the hard case",
          paragraphs: [
            "Separating a whistle from a thump is simple. Separating either of them from somebody talking is not, because a voice has a bit of everything. Vowels carry low energy, and every \"s\" is a burst of high noise that looks a lot like a bag being opened.",
            "Our first attempt confused all of them. Vampi and Roco woke up to more or less the same things, and the first person who tried them told us the difference was not clear. It wasn't.",
            "The fix was patience. Instead of deciding instantly, these three wait a quarter of a second and look at what came before and after. An \"s\" in the middle of a sentence is surrounded by voice, so it is ignored. A whistle stands on its own. For Boing, a bang must rise clearly above what was there before and die away almost at once; a word usually doesn't.",
          ],
        },
        {
          heading: "Where it still fails",
          paragraphs: [
            "It is not perfect, and we would rather say so. On the hardest levels, a loud sentence full of \"s\" sounds can still wake Vampi. A single short word, said sharply, can fool Boing. And Roco's idea of a deep voice includes many voices their owners would not call deep.",
            "We decided that was acceptable, because the monsters are asleep, after all, and nobody expects a sleeping monster to be reasonable. What was not acceptable was a player not understanding why they lost. So before each turn you can try sounds for free and watch the bar react, and the screen reminds you what that monster hears.",
          ],
        },
        {
          heading: "The dares change too",
          paragraphs: [
            "This also changes the list of dares without touching it. Opening a can in front of Roco is a very different problem from opening it in front of Boing. The same task that is a disaster with one monster is almost relaxing with another, so picking your monster is already part of the plan.",
          ],
        },
      ],
    },
    es: {
      slug: "cuatro-monstruos-cuatro-oidos",
      title: "Cuatro monstruos, cuatro oídos",
      summary: "Cómo hacer personajes que se juegan distinto, y no solo se ven distintos, cambiando qué parte del sonido les llega.",
      intro: [
        "Grumbo tiene tres amigos: Vampi, Roco y Boing. Habría sido fácil ponerles otros colores y otro rugido y darlo por hecho. Queríamos que elegir monstruo cambiara lo que puedes permitirte.",
      ],
      sections: [
        {
          heading: "Los mismos límites, otro oído",
          paragraphs: [
            "Los cuatro monstruos comparten los límites de ruido. Lo que cambia es qué parte del sonido les llega. Grumbo lo oye todo. Vampi oye lo agudo, como un silbido, unas llaves o una bolsa que cruje. Roco oye lo grave: pasos, un golpe en la mesa, una voz profunda. Boing pasa de todo lo que dura un rato y solo reacciona a los golpes secos, como una palmada o un portazo.",
            "Como todos pierden información respecto a Grumbo, ninguno puede ser más sensible que él. Eso hizo mucho más fácil equilibrar el juego: afinamos un oído con cuidado, y los otros tres son ese mismo oído con algo de menos.",
          ],
        },
        {
          heading: "Lo difícil es la voz",
          paragraphs: [
            "Separar un silbido de un golpe es sencillo. Separarlos de alguien que habla no lo es, porque una voz tiene un poco de todo. Las vocales llevan energía grave, y cada «s» es un soplido agudo que se parece mucho a una bolsa que se abre.",
            "Nuestro primer intento los confundía a todos. Vampi y Roco se despertaban más o menos con lo mismo, y la primera persona que los probó nos dijo que las diferencias no estaban claras. No lo estaban.",
            "La solución fue la paciencia. En vez de decidir al instante, estos tres esperan un cuarto de segundo y miran qué había antes y qué vino después. Una «s» en mitad de una frase está rodeada de voz, así que no cuenta. Un silbido va solo. Para Boing, un golpe tiene que destacar claramente sobre lo anterior y apagarse casi enseguida; una palabra no suele hacerlo.",
          ],
        },
        {
          heading: "Dónde falla todavía",
          paragraphs: [
            "No es perfecto, y preferimos decirlo. En los niveles más difíciles, una frase fuerte llena de eses aún puede despertar a Vampi. Una palabra corta y seca puede engañar a Boing. Y lo que Roco entiende por voz grave incluye muchas voces cuyos dueños no llamarían graves.",
            "Nos pareció aceptable, porque al fin y al cabo están dormidos y nadie espera que un monstruo dormido sea razonable. Lo que no era aceptable es perder sin entender por qué. Por eso antes de cada turno puedes probar ruidos gratis y ver cómo responde la barra, y la pantalla te recuerda qué oye ese monstruo.",
          ],
        },
        {
          heading: "También cambian los retos",
          paragraphs: [
            "Esto también cambia la lista de retos sin tocarla. Abrir una lata delante de Roco es un problema muy distinto de abrirla delante de Boing. Lo que con un monstruo es un desastre, con otro es casi relajante, así que elegir monstruo ya es parte del plan.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-28",
    en: {
      slug: "recording-video-without-a-server",
      title: "Recording the scare without a server",
      summary: "Every turn of Don't Wake Grumbo becomes a video, and that video never leaves your device unless you share it.",
      intro: [
        "The point of Don't Wake Grumbo is the face you make when it goes wrong. So the game records every turn: your camera, the monster, the noise bar and the real sound of the table, already edited together. We did not want those videos on a server of ours, so all of it happens inside your browser.",
      ],
      sections: [
        {
          heading: "Two videos at once",
          paragraphs: [
            "People share vertical videos on their phones and horizontal ones from a computer, and nobody knows which one they will want before the good moment happens. Cropping afterwards does not work: you either cut the player or cut the monster.",
            "The game draws both at the same time. While you play, one picture is laid out with the camera above and the monster below, and another with the two side by side. Both are encoded as they are drawn and share a single soundtrack. You choose the shape at the end, when you already know whether the turn was worth it.",
          ],
        },
        {
          heading: "The monster cannot hear itself",
          paragraphs: [
            "Grumbo snores. If that snore came out of your speakers while the game was listening, the microphone would pick it up and he could wake himself up. Players would lose a life without having moved, which is the worst thing this game can do.",
            "So while the microphone is listening, the snoring goes straight into the video without passing through the speakers. You hear it when you watch the recording. If you play with headphones, you can turn on a setting that lets you hear it live too.",
          ],
        },
        {
          heading: "Finding the exact moment",
          paragraphs: [
            "When the monster wakes up, the game knows precisely which sound did it. That lets it build a slow motion replay by itself, with the picture and the noise of that instant, without anybody touching an editor. There is also a short cut of the turn that keeps the introduction, the best part and the ending, and skips the waiting.",
          ],
        },
        {
          heading: "What we gave up",
          paragraphs: [
            "Keeping everything on the device has a price. If you clear your browser's data, the videos go with it, and if you change phones they do not follow you. There is limited room, so when you have many, the oldest are deleted; the game tells you to save the ones you like to your photos. And some older browsers can record only one of the two shapes.",
            "In exchange, we have no videos of anybody. We cannot lose them, leak them or be asked for them, because they were never sent to us. For a game that points a camera at people in their living rooms, that seemed like the right trade.",
          ],
        },
      ],
    },
    es: {
      slug: "grabar-video-sin-servidor",
      title: "Grabar el susto sin un servidor",
      summary: "Cada turno de No despiertes a Grumbo se convierte en un vídeo, y ese vídeo no sale de tu aparato si tú no lo compartes.",
      intro: [
        "La gracia de No despiertes a Grumbo es la cara que pones cuando sale mal. Por eso el juego graba cada turno: tu cámara, el monstruo, la barra de ruido y el sonido real de la mesa, ya montados. No queríamos tener esos vídeos en un servidor nuestro, así que todo ocurre dentro de tu navegador.",
      ],
      sections: [
        {
          heading: "Dos vídeos a la vez",
          paragraphs: [
            "Los vídeos se comparten en vertical desde el móvil y en horizontal desde un ordenador, y nadie sabe cuál va a querer antes de que llegue el buen momento. Recortar después no funciona: o cortas a la persona o cortas al monstruo.",
            "El juego dibuja los dos a la vez. Mientras juegas, una imagen lleva la cámara arriba y el monstruo abajo, y otra los pone uno al lado del otro. Las dos se codifican según se dibujan y comparten el mismo sonido. El formato lo eliges al final, cuando ya sabes si el turno ha merecido la pena.",
          ],
        },
        {
          heading: "El monstruo no puede oírse a sí mismo",
          paragraphs: [
            "Grumbo ronca. Si ese ronquido saliera por los altavoces mientras el juego escucha, el micrófono lo recogería y podría despertarse él solo. Perderías una vida sin haberte movido, que es lo peor que puede hacer este juego.",
            "Así que, mientras el micrófono escucha, el ronquido va directo al vídeo sin pasar por los altavoces. Lo oyes al ver la grabación. Si juegas con auriculares, hay un ajuste para oírlo también en directo.",
          ],
        },
        {
          heading: "Encontrar el instante exacto",
          paragraphs: [
            "Cuando el monstruo se despierta, el juego sabe con precisión qué sonido ha sido. Eso le permite montar solo una repetición a cámara lenta, con la imagen y el ruido de ese instante, sin que nadie abra un editor. También hay una versión corta del turno que guarda la presentación, lo mejor y el final, y se salta las esperas.",
          ],
        },
        {
          heading: "A qué renunciamos",
          paragraphs: [
            "Guardarlo todo en el aparato tiene un precio. Si borras los datos del navegador, los vídeos se van con ellos, y si cambias de móvil no te siguen. El sitio es limitado, así que cuando hay muchos se borran los más antiguos; el juego te avisa para que pases a tus fotos los que te gusten. Y algunos navegadores antiguos solo pueden grabar uno de los dos formatos.",
            "A cambio, no tenemos vídeos de nadie. No podemos perderlos ni filtrarlos, ni nadie puede pedírnoslos, porque nunca nos han llegado. Para un juego que apunta con una cámara a gente en su salón, nos pareció lo correcto.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-28",
    en: {
      slug: "when-your-microphone-hides-noise",
      title: "When your microphone hides the noise",
      summary: "Modern microphones are designed to remove exactly the sounds our game needs. How we detect it, and what to do about it.",
      intro: [
        "Computers and phones have become very good at cleaning up sound. On a video call, that is a gift: the keyboard, the dog and the neighbor's drill vanish, and only your voice is left. For a game about hearing a chip bag, it is a disaster.",
      ],
      sections: [
        {
          heading: "A game that cannot be lost",
          paragraphs: [
            "Noise filters look for speech and remove the rest. With one of them on, you can clap next to the microphone and the game receives almost nothing. The monster sleeps through everything, you win every dare, and it stops being fun after two turns.",
            "The game asks the browser for the raw sound, without echo cancellation, noise reduction or automatic volume. Most of the time that is enough. But some filters live outside the browser, in the headset's software or in a separate program, and the browser has no idea they are there.",
          ],
        },
        {
          heading: "A few seconds to find out",
          paragraphs: [
            "That is why the first time you use a microphone there is a short check. First you stay quiet, so we learn how the room sounds. Then you say a sentence in your normal voice. Then you clap.",
            "If the game hears the sentence and also the clap, all is well. If it hears you talk but the clap never arrives, something is eating the noises, and we say so in plain words. If it hears neither, the microphone is probably muted or it is the wrong one. You can skip the check, and it is only done once for each microphone.",
          ],
        },
        {
          heading: "Not every microphone speaks the same language",
          paragraphs: [
            "The check has a second job. The number a microphone gives for a whisper depends on the model, on its gain and on how far away it is. Two laptops side by side can differ a lot. Your normal voice gives us a reference: if it arrives much louder or much softer than usual, the levels move with it. If not, we leave them alone.",
            "The decibels you see on screen are a translation of that, meant to be easy to picture. They are not a laboratory measurement, and we would not use them to complain about the neighbors.",
          ],
        },
        {
          heading: "If the monster never wakes up",
          paragraphs: [
            "Look for programs that improve your voice, such as Krisp or NVIDIA Broadcast, and turn them off while you play. In the game's settings, pick the microphone by its own name instead of the virtual one those programs add. With wireless earbuds, try the microphone built into the computer or the phone.",
            "Then open Settings and look at \"Grumbo's hearing\". It shows live what your microphone picks up and which levels that sound would wake him on. Drop a coin on the table: if the bar jumps, you are ready to play.",
          ],
        },
      ],
    },
    es: {
      slug: "cuando-tu-microfono-esconde-el-ruido",
      title: "Cuando tu micrófono esconde el ruido",
      summary: "Los micrófonos modernos están hechos para borrar justo los sonidos que nuestro juego necesita. Cómo lo detectamos y qué hacer.",
      intro: [
        "Los ordenadores y los móviles se han vuelto muy buenos limpiando el sonido. En una videollamada es un regalo: el teclado, el perro y el taladro del vecino desaparecen y solo queda tu voz. Para un juego que va de oír una bolsa de patatas, es un desastre.",
      ],
      sections: [
        {
          heading: "Un juego en el que no se puede perder",
          paragraphs: [
            "Los filtros de ruido buscan la voz y quitan lo demás. Con uno encendido, puedes dar una palmada junto al micrófono y al juego no le llega casi nada. El monstruo no se entera, ganas todos los retos y a los dos turnos deja de tener gracia.",
            "El juego le pide al navegador el sonido tal cual, sin cancelación de eco, sin reducción de ruido y sin volumen automático. Casi siempre basta. Pero algunos filtros viven fuera del navegador, en el programa de los cascos o en una aplicación aparte, y el navegador no sabe que están ahí.",
          ],
        },
        {
          heading: "Unos segundos para saberlo",
          paragraphs: [
            "Por eso, la primera vez que usas un micrófono hay una prueba corta. Primero te callas, para saber cómo suena la sala. Después dices una frase con tu voz normal. Y luego das una palmada.",
            "Si el juego oye la frase y también la palmada, todo va bien. Si te oye hablar pero la palmada no llega, algo se está comiendo los ruidos, y te lo decimos con palabras sencillas. Si no oye ninguna de las dos, seguramente el micrófono está silenciado o no es el que toca. La prueba se puede saltar, y solo se hace una vez con cada micrófono.",
          ],
        },
        {
          heading: "No todos los micrófonos hablan el mismo idioma",
          paragraphs: [
            "La prueba tiene un segundo trabajo. El número que da un micrófono para un susurro depende del modelo, de su ganancia y de la distancia. Dos portátiles uno al lado del otro pueden ser muy distintos. Tu voz normal nos da una referencia: si llega mucho más fuerte o mucho más floja de lo habitual, los niveles se mueven con ella. Si no, los dejamos como están.",
            "Los decibelios que ves en pantalla son una traducción de eso, pensada para hacerse una idea. No son una medida de laboratorio, y no las usaríamos para quejarnos de los vecinos.",
          ],
        },
        {
          heading: "Si el monstruo no se despierta nunca",
          paragraphs: [
            "Busca programas que mejoren tu voz, como Krisp o NVIDIA Broadcast, y apágalos mientras juegas. En los ajustes del juego, elige el micrófono por su nombre y no el virtual que añaden esos programas. Con auriculares inalámbricos, prueba el micrófono del propio ordenador o del móvil.",
            "Después abre Ajustes y mira «Oído de Grumbo». Enseña en directo lo que recoge tu micrófono y en qué niveles lo despertaría ese sonido. Deja caer una moneda en la mesa: si la barra salta, ya puedes jugar.",
          ],
        },
      ],
    },
  },
];
