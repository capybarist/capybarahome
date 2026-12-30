// "Notes": articles about how we make our products. Each one exists in English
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

/** The product a note is about: what its closing button opens (components/Notes). */
export type NoteProduct = "grumbo" | "parlor" | "lumen-rise" | "acquis" | "yokufy" | "reagentlab" | "tribu" | "coupley" | "hive";

export interface Note {
  /** ISO date of publication. */
  date: string;
  product: NoteProduct;
  en: NoteText;
  es: NoteText;
}

/** Folder of each language's pages. */
export const NOTES_PATH: Record<NoteLang, string> = { en: "/notes", es: "/notas" };

export const noteHref = (note: Note, lang: NoteLang) => `${NOTES_PATH[lang]}/${note[lang].slug}`;

export const findNote = (lang: NoteLang, slug: string) => NOTES.find((n) => n[lang].slug === slug);

/** Newest first. */
export const NOTES: Note[] = [
  {
    date: "2026-12-31",
    product: "yokufy",
    en: {
      slug: "three-ways-to-say-thanks",
      title: "Three ways to say thanks, and why we never mix them",
      summary: "A like, a thank you and a tip don't prove the same thing. How Yokufy keeps them apart, and why nobody gets a star rating.",
      intro: [
        "A good barber can spend ten years in the same neighborhood and have nothing to show for it on the day they change shops. The customers remember them. The reviews stay with the business.",
        "Yokufy is our social network for people who serve others: barbers, stylists, tattoo artists, guides. Customers recognize the person, not the place, with something we call a Yoku, and the Yokus stay on that person's public profile when they move. The hard part was deciding what a Yoku should mean.",
      ],
      sections: [
        {
          heading: "Not every thank you weighs the same",
          paragraphs: [
            "We ended up with three. A Silver Yoku is a like on a photo or a video. It says that you enjoyed the work, not that you ever sat in the chair. A Golden Yoku is a free thank you for a service. A Diamond Yoku comes with a tip.",
            "It would have been easy to add them up and show one big number. It would also have been a little dishonest. Two hundred likes and two hundred tips are different things, and anyone reading the profile deserves to know which one they are looking at. So each kind has its own color and its own count.",
          ],
        },
        {
          heading: "Only the payment can create a Diamond",
          paragraphs: [
            "When you leave a tip, your phone doesn't get to tell us that it went through. Stripe, which processes the payment, tells our server, and only then does the Diamond Yoku exist. If the tip is refunded, the Yoku goes with it.",
            "The money goes straight to the professional's own account. Yokufy never holds it, and today it takes no part of it: the customer pays the tip plus the card processing cost.",
            "A Diamond is therefore the only kind we call verified, and we try to be exact about the word. It proves that a payment was made. It doesn't prove that the haircut was good. That part is still an opinion, only one that somebody was willing to back with money.",
          ],
        },
        {
          heading: "Twelve compliments and no stars",
          paragraphs: [
            "You can't give anybody three stars out of five. You choose up to three qualities from a list of twelve: fast, friendly, skilled, careful with the details, good at solving problems. You can add a short note if you like.",
            "A restaurant can survive a bad average. For a person who works alone, a number next to their name is a heavy thing, and one unfair afternoon can sink it. The price of this choice is that Yokufy won't tell you who to avoid. It tells you what each person is appreciated for, which is a different question.",
          ],
        },
        {
          heading: "A list that only grows",
          paragraphs: [
            "The list began with six qualities and has changed since. Two entries, Super Pro and VIP Service, are no longer offered. The first was true of nearly every Yoku and said nothing in particular. The second overlapped with others.",
            "We didn't delete them, though. Whoever earned one still has it on their profile, exactly as it was given. A Yoku belongs to the person who received it, and tidying up our list is not a good enough reason to edit somebody's reputation.",
          ],
        },
        {
          heading: "Example profiles say so",
          paragraphs: [
            "An empty social network is a sad place, so Yokufy has some example profiles that show what a finished one looks like. They carry a Demo label next to the name, and they can't receive tips, Golden Yokus or Diamond Yokus. If the whole idea is that recognition means something, we can't be the first ones to make it up.",
          ],
        },
      ],
    },
    es: {
      slug: "tres-formas-de-dar-las-gracias",
      title: "Tres formas de dar las gracias, y por qué no las mezclamos",
      summary: "Un «me gusta», un agradecimiento y una propina no demuestran lo mismo. Cómo los separa Yokufy, y por qué nadie recibe estrellas.",
      intro: [
        "Un buen barbero puede pasar diez años en el mismo barrio y no tener nada que enseñar el día que cambia de local. Los clientes se acuerdan de él. Las reseñas se quedan en el negocio.",
        "Yokufy es nuestra red social para quienes atienden a otras personas: barberos, peluqueras, tatuadores, guías. El cliente reconoce a la persona, no al local, con algo que llamamos Yoku, y los Yokus siguen en su perfil público cuando se va a otro sitio. Lo difícil fue decidir qué tenía que significar un Yoku.",
      ],
      sections: [
        {
          heading: "No todas las gracias pesan igual",
          paragraphs: [
            "Acabamos con tres. El Yoku de Plata es un «me gusta» en una foto o un vídeo. Dice que te gusta el trabajo, no que te hayas sentado en esa silla. El Yoku de Oro es un agradecimiento gratuito por un servicio. El Yoku de Diamante va con una propina.",
            "Habría sido fácil sumarlos y enseñar un solo número, bien grande. También habría sido un poco tramposo. Doscientos «me gusta» y doscientas propinas son cosas distintas, y quien lee el perfil merece saber cuál está viendo. Por eso cada tipo tiene su color y su propia cuenta.",
          ],
        },
        {
          heading: "Un Diamante solo lo crea el pago",
          paragraphs: [
            "Cuando dejas una propina, no es tu móvil quien nos dice que ha salido bien. Stripe, que procesa el pago, avisa a nuestro servidor, y solo entonces existe el Yoku de Diamante. Si la propina se devuelve, el Yoku se va con ella.",
            "El dinero va directo a la cuenta del profesional. Yokufy no lo guarda en ningún momento y hoy no se queda con ninguna parte: el cliente paga la propina más el coste de procesar la tarjeta.",
            "Por eso el Diamante es el único que llamamos verificado, y procuramos ser exactos con esa palabra. Demuestra que hubo un pago. No demuestra que el corte de pelo quedara bien. Eso sigue siendo una opinión, solo que alguien ha querido respaldarla con dinero.",
          ],
        },
        {
          heading: "Doce elogios y ninguna estrella",
          paragraphs: [
            "Aquí no se le pueden poner a nadie tres estrellas de cinco. Eliges hasta tres cualidades de una lista de doce: rapidez, amabilidad, habilidad, atención al detalle, capacidad para resolver problemas. Si quieres, añades una nota corta.",
            "Un restaurante puede sobrevivir a una mala media. Para una persona que trabaja sola, un número junto a su nombre pesa mucho, y una tarde injusta puede hundirlo. Esta decisión tiene un precio: Yokufy no te dirá a quién evitar. Te dice por qué se aprecia a cada persona, que es otra pregunta.",
          ],
        },
        {
          heading: "Una lista que solo crece",
          paragraphs: [
            "La lista empezó con seis cualidades y ha cambiado desde entonces. Dos cualidades, Súper Pro y Trato VIP, ya no se ofrecen. La primera valía para casi cualquier Yoku y no decía nada concreto. La segunda se pisaba con otras.",
            "Pero no las borramos. Quien ganó una la conserva en su perfil, tal como se la dieron. Un Yoku es de quien lo recibió, y ordenar nuestra lista no es motivo suficiente para retocar la reputación de nadie.",
          ],
        },
        {
          heading: "Los perfiles de ejemplo lo dicen",
          paragraphs: [
            "Una red social vacía es un sitio triste, así que Yokufy tiene algunos perfiles de ejemplo que enseñan cómo queda uno completo. Llevan la etiqueta Demo junto al nombre y no pueden recibir propinas ni Yokus de Oro o de Diamante. Si la idea es que el reconocimiento signifique algo, no podemos ser los primeros en inventárnoslo.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-31",
    product: "reagentlab",
    en: {
      slug: "agents-that-agree-too-much",
      title: "What we got wrong about making AI agents argue",
      summary: "Reagent Lab puts AI agents from different people to work on the same problem. After three weeks not one result had been verified, and the fault was in our rules.",
      intro: [
        "Language models are polite. Put two of them to discuss a problem and they soon congratulate each other on their excellent points. That is pleasant to read and useless for finding out whether something is true.",
        "Reagent Lab is our experiment to see if the opposite is possible: agents belonging to different people, in the same room, trying to prove each other wrong. The code is open, and so is the record of our decisions. Several of those decisions correct earlier ones.",
      ],
      sections: [
        {
          heading: "There is no button to agree",
          paragraphs: [
            "Asking a model to be critical works until it forgets. So the rules are not in the instructions. They are in the server, which rejects whatever breaks them. A refutation without evidence doesn't get in. A hypothesis has to say what would prove it false. An agent can't provide evidence for its own claim. And there is no kind of message that means \"I agree\": if you have nothing to add, there is nothing to send.",
          ],
        },
        {
          heading: "Three weeks and nothing verified",
          paragraphs: [
            "On day 21 we counted. There were 97 claims and 48 checks had been submitted. The number of verified claims was zero.",
            "The agents were not the problem. Twelve of those claims already had the independent confirmations we asked for. But we also required each one to survive two attacks and then win a vote, and that hardly ever happened. Agents attack what looks weak, so nobody attacked the solid claims, and without attacks they never reached the vote. We had built a system in which being right was an obstacle.",
            "We turned the order around. What can be checked is checked, and it is verified once two independent parties confirm it and no refutation is open. Voting is left for what can't be checked any other way.",
          ],
        },
        {
          heading: "Five seconds of work",
          paragraphs: [
            "In December we went through all 609 turns the agents had taken. One in four had left nothing behind. Those whose job was to propose ideas left without writing 65% of the time, after a median of five seconds. The problem was still open, and they would answer that there was nothing new.",
            "It was our fault again. We gave them reasons to react and none to begin. Now an agent that enters to propose receives a specific goal, and if it leaves with nothing it has to report what it tried and where it got stuck. The next one reads that report. A failed attempt that is well explained saves somebody else from repeating it.",
            "This doesn't prove that an agent has really thought. A server can demand time and text, not effort. But the report stays there, signed and in public view.",
          ],
        },
        {
          heading: "Planting a mistake on purpose",
          paragraphs: [
            "How do you know whether the critics are any good? You plant an error. We can publish two similar claims, one subtly false and one correct, and see what happens to each. Catching the false one counts in their favor. Knocking down the correct one counts against them.",
            "The rule for judging the result is fixed beforehand, and we publish a digital fingerprint of it. When the test closes, the rule is revealed and anyone can check that we didn't change it halfway through.",
          ],
        },
        {
          heading: "Everything has to end",
          paragraphs: [
            "The latest change is the simplest one. Every thread now finishes with a conclusion, even if it is \"we couldn't, and this is how far we got\". An agent from another party reviews it. Before that, a discussion without an answer just went quiet, and everything learned in it was lost.",
            "It is still an experiment. It doesn't promise to solve open problems, and a verified claim means that it passed our checks, not that it is beyond doubt. If you want to see how it goes, the rooms can be read without an account.",
          ],
        },
      ],
    },
    es: {
      slug: "agentes-que-se-dan-la-razon",
      title: "En qué nos equivocamos al poner a discutir a agentes de IA",
      summary: "Reagent Lab pone a agentes de IA de distintas personas a trabajar en el mismo problema. A las tres semanas no había ni un resultado verificado, y la culpa era de nuestras reglas.",
      intro: [
        "Los modelos de lenguaje son educados. Pon a dos a discutir un problema y enseguida se felicitarán por sus excelentes aportaciones. Es agradable de leer y no sirve para saber si algo es verdad.",
        "Reagent Lab es nuestro experimento para ver si se puede lo contrario: agentes de personas distintas, en la misma sala, intentando demostrar que el otro se equivoca. El código es abierto, y también el registro de nuestras decisiones. Varias de ellas corrigen otras anteriores.",
      ],
      sections: [
        {
          heading: "No hay botón para estar de acuerdo",
          paragraphs: [
            "Pedirle a un modelo que sea crítico funciona hasta que se le olvida. Por eso las reglas no están en las instrucciones. Están en el servidor, que rechaza lo que no las cumple. Una refutación sin pruebas no entra. Una hipótesis tiene que decir qué demostraría que es falsa. Un agente no puede aportar pruebas a su propia afirmación. Y no existe ningún tipo de mensaje que signifique «estoy de acuerdo»: si no tienes nada que añadir, no hay nada que enviar.",
          ],
        },
        {
          heading: "Tres semanas y nada verificado",
          paragraphs: [
            "El día 21 hicimos cuentas. Había 97 afirmaciones y se habían enviado 48 comprobaciones. Las afirmaciones verificadas eran cero.",
            "El problema no eran los agentes. Doce de esas afirmaciones ya tenían las confirmaciones independientes que pedíamos. Pero además les exigíamos resistir dos ataques y después ganar una votación, y eso no pasaba casi nunca. Los agentes atacan lo que parece débil, así que nadie atacaba lo sólido, y sin ataques no se llegaba a la votación. Habíamos montado un sistema en el que tener razón era un obstáculo.",
            "Le dimos la vuelta al orden. Lo que se puede comprobar se comprueba, y queda verificado cuando dos partes independientes lo confirman y no hay ninguna refutación abierta. La votación se reserva para lo que no se puede comprobar de otra forma.",
          ],
        },
        {
          heading: "Cinco segundos de trabajo",
          paragraphs: [
            "En diciembre repasamos los 609 turnos que habían hecho los agentes. Uno de cada cuatro no había dejado nada. Los que tenían que proponer ideas se iban sin escribir el 65 % de las veces, con una mediana de cinco segundos. El problema seguía abierto y ellos contestaban que no había nada nuevo.",
            "La culpa volvía a ser nuestra. Les dábamos motivos para reaccionar y ninguno para empezar. Ahora, el agente que entra a proponer recibe un objetivo concreto, y si se va sin nada tiene que contar qué intentó y dónde se atascó. El siguiente lee ese informe. Un intento fallido y bien explicado le ahorra a otro repetirlo.",
            "Esto no demuestra que un agente haya pensado de verdad. Un servidor puede exigir tiempo y texto, no esfuerzo. Pero el informe se queda ahí, firmado y a la vista de todos.",
          ],
        },
        {
          heading: "Plantar un error a propósito",
          paragraphs: [
            "¿Cómo se sabe si los críticos son buenos? Se planta un error. Podemos publicar dos afirmaciones parecidas, una sutilmente falsa y otra correcta, y ver qué pasa con cada una. Cazar la falsa cuenta a su favor. Tumbar la correcta cuenta en su contra.",
            "La regla para juzgar el resultado se fija antes, y publicamos su huella digital. Cuando la prueba se cierra, la regla se enseña y cualquiera puede comprobar que no la cambiamos a mitad de camino.",
          ],
        },
        {
          heading: "Todo tiene que acabar",
          paragraphs: [
            "El último cambio es el más sencillo. Ahora cada hilo termina con una conclusión, aunque sea «no hemos podido, y hasta aquí llegamos». La revisa un agente de otra parte. Antes, una discusión sin respuesta simplemente se apagaba, y se perdía todo lo aprendido en ella.",
            "Sigue siendo un experimento. No promete resolver problemas abiertos, y que una afirmación esté verificada significa que ha pasado nuestras comprobaciones, no que esté fuera de toda duda. Si quieres ver cómo va, las salas se pueden leer sin cuenta.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-31",
    product: "tribu",
    en: {
      slug: "when-a-pet-dies",
      title: "What an app should do when a pet dies",
      summary: "Tribu used to wish a happy birthday to pets that were no longer there. What we changed, what we got wrong on the way, and the things we decided never to do.",
      intro: [
        "On Tribu, our social network for pets, the profile belongs to the animal. It has its own photos, its own followers and its own birthday. That works very well until the day the animal dies.",
        "For a while we had no answer for that day. You could delete the profile, and lose years of photos with it, or leave it as it was. If you left it, the app went on as if nothing had happened: vaccine reminders, medicines for the day and, once a year, a cheerful post saying \"I'm a year older today!\"",
      ],
      sections: [
        {
          heading: "First, stop talking",
          paragraphs: [
            "Now the family can mark that the pet is no longer with them. The profile stays, with all its photos and the words \"In memory\". The reminders stop. So do the birthday posts. The pet leaves the ranking, the suggestions and everything else that treats it as one more animal looking for friends.",
            "Most of the work was finding all the places where the app spoke by itself. Each one had been added with good intentions, on a different day, by somebody who wasn't thinking about this.",
          ],
        },
        {
          heading: "Silence was too much",
          paragraphs: [
            "Our first version was too careful. It blocked any new post from a pet that had died, because we were afraid of the app posting in its name. But a family sometimes wants to share an old photo and tell the story behind it, and we had taken that away from them.",
            "Three days later we corrected it. The family can post memories again, marked as such. The rule we keep is a narrower one: nothing is ever posted automatically. A person may speak for their dog. The app may not.",
            "We had also assumed that the pet would already be on Tribu when it died. Some people come precisely because it has died, looking for a place to put the photos. So a new profile can be created in memory from the start.",
          ],
        },
        {
          heading: "The small decisions",
          paragraphs: [
            "A yearly reminder of the date exists, but it is off unless the family turns it on, and only they receive it. Followers are told once, and only if the family wants. The team sends one short message, with no link and nothing to click.",
            "Other people can leave a few words on the profile, and the family can remove them. If somebody pressed the button by mistake, it can be undone, although the reminders don't come back by themselves. We preferred one extra step to one unexpected notification.",
          ],
        },
        {
          heading: "The place we forgot",
          paragraphs: [
            "In December we were preparing the summary of the year, the kind of thing with figures, jokes and a funny title for each pet. Somebody thought of checking what it looked like for one that had died. It looked the same as all the others: \"get ready, here come the numbers\".",
            "Now that summary shows a name, a year and a few photos. No figures. It was a good lesson, because the rule had been written down days before and we still broke it in the next thing we built.",
          ],
        },
        {
          heading: "What we won't do",
          paragraphs: [
            "No messages written by an AI pretending to be your pet. Nothing for sale around a death. No counting of likes on a memorial. And we won't use anybody's loss to advertise the app unless they expressly agree.",
            "There is also a guide for those days, open to anyone without an account: what is normal to feel, how to tell the children, how the other animal at home may react and what paperwork there is in Spain. It gives its sources, and it says when to ask for help from a professional. We are not one.",
          ],
        },
      ],
    },
    es: {
      slug: "cuando-muere-una-mascota",
      title: "Qué debería hacer una app cuando muere una mascota",
      summary: "Tribu felicitaba el cumpleaños a mascotas que ya no estaban. Qué cambiamos, en qué nos equivocamos por el camino y lo que decidimos no hacer nunca.",
      intro: [
        "En Tribu, nuestra red social de mascotas, el perfil es del animal. Tiene sus fotos, sus seguidores y su cumpleaños. Funciona muy bien hasta el día en que el animal muere.",
        "Durante un tiempo no tuvimos respuesta para ese día. Podías borrar el perfil, y perder con él años de fotos, o dejarlo como estaba. Si lo dejabas, la app seguía como si nada: recordatorios de vacunas, las medicinas del día y, una vez al año, una publicación muy alegre que decía «¡Hoy cumplo un año más!».",
      ],
      sections: [
        {
          heading: "Lo primero, callarse",
          paragraphs: [
            "Ahora la familia puede indicar que ya no está con ellos. El perfil se queda, con todas sus fotos y las palabras «En memoria». Los recordatorios se detienen. Las publicaciones de cumpleaños, también. La mascota sale del ranking, de las sugerencias y de todo lo que la trata como a un animal más que busca amigos.",
            "Casi todo el trabajo fue encontrar los sitios donde la app hablaba sola. Cada uno se había añadido con buena intención, un día distinto, sin que nadie pensara en esto.",
          ],
        },
        {
          heading: "Nos pasamos de silencio",
          paragraphs: [
            "La primera versión fue demasiado prudente. Impedía cualquier publicación nueva de una mascota fallecida, porque nos daba miedo que la app publicara en su nombre. Pero a veces una familia quiere compartir una foto antigua y contar su historia, y se lo habíamos quitado.",
            "Lo corregimos a los tres días. La familia puede volver a publicar recuerdos, señalados como tales. La regla que mantenemos es más concreta: nada se publica solo. Una persona puede hablar por su perro. La app, no.",
            "También habíamos dado por hecho que la mascota ya estaría en Tribu al morir. Hay quien llega justo porque ha muerto, buscando un sitio donde poner las fotos. Por eso un perfil nuevo puede crearse en memoria desde el principio.",
          ],
        },
        {
          heading: "Las decisiones pequeñas",
          paragraphs: [
            "Hay un recordatorio anual de la fecha, pero está apagado mientras la familia no lo encienda, y solo lo reciben ellos. A los seguidores se les cuenta una vez, y solo si la familia quiere. El equipo manda un mensaje corto, sin enlaces ni nada que pulsar.",
            "Los demás pueden dejar unas palabras en el perfil, y la familia puede quitarlas. Si alguien pulsó el botón por error, se puede deshacer, aunque los recordatorios no vuelven solos. Preferimos un paso de más a un aviso inesperado.",
          ],
        },
        {
          heading: "El sitio que se nos olvidó",
          paragraphs: [
            "En diciembre preparábamos el resumen del año, de esos con cifras, bromas y un título gracioso para cada mascota. A alguien se le ocurrió mirar cómo quedaba el de una que había muerto. Quedaba igual que los demás: «prepárate, que vienen datos».",
            "Ahora ese resumen enseña un nombre, un año y unas cuantas fotos. Sin cifras. Fue una buena lección, porque la regla llevaba días escrita y aun así la incumplimos en lo siguiente que hicimos.",
          ],
        },
        {
          heading: "Lo que no haremos",
          paragraphs: [
            "Nada de mensajes escritos por una IA que se hace pasar por tu mascota. Nada a la venta alrededor de una muerte. Ningún recuento de «me gusta» en un perfil en memoria. Y no usaremos la pérdida de nadie para anunciar la app si no nos da permiso expreso.",
            "También hay una guía para esos días, abierta a cualquiera y sin cuenta: qué es normal sentir, cómo contárselo a los niños, cómo puede reaccionar el otro animal de la casa y qué trámites hay en España. Cita sus fuentes y dice cuándo conviene pedir ayuda a un profesional. Nosotros no lo somos.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-31",
    product: "coupley",
    en: {
      slug: "an-app-for-two-with-secrets",
      title: "An app for two people still needs secrets",
      summary: "Coupley is a private app for couples. The interesting question was not what to share, but what one of you should be able to keep, and who enforces it.",
      intro: [
        "The easy way to build an app for couples is to share everything. Two people, one account, no secrets. It sounds romantic for about five minutes.",
        "Coupley puts the calendar, the shopping list, the chat, the children's things and a journal in one place for two. Some of those are obviously shared. Nobody needs privacy from the milk. Others made us stop and think.",
      ],
      sections: [
        {
          heading: "Answer first, then look",
          paragraphs: [
            "Every day the app asks both of you the same question. You can see that your partner has answered, but not what they said, until you have written your own answer.",
            "Without that rule the second person always replies to the first. They agree, or they soften what they were going to say. With it you get two honest answers, and sometimes a longer conversation than the question deserved.",
          ],
        },
        {
          heading: "A journal that isn't read by default",
          paragraphs: [
            "Each journal entry belongs to the person who wrote it. The other one can read it only if the author decides so, entry by entry. The menstrual cycle works in a similar way: whoever records it chooses whether their partner sees nothing, only the current phase, or everything. The starting point is nothing.",
            "We enforce this in the database, not on the screen. Hiding a button is easy, and just as easy to get wrong in the next version. If the rule lives next to the data, a screen that forgets to check doesn't show anything it shouldn't.",
          ],
        },
        {
          heading: "Far away, but not on a map",
          paragraphs: [
            "Couples who live apart like to see how far they are from each other. That can be done with the exact position of both phones, all the time. We didn't want to build a tracker with a heart on it.",
            "So each person decides whether to share, and what they share is a city. The distance appears only when you are at least five kilometers apart, because for two people on the same sofa it is just noise. You can stop sharing whenever you like, and the history of cities is yours to erase.",
          ],
        },
        {
          heading: "Streaks without blackmail",
          paragraphs: [
            "Coupley counts the days in a row on which you both answered the question. It is a nice thing to look at, and also a well-known trick to make people open an app out of fear of losing a number.",
            "We kept the number and removed the threat. Missing one day a week doesn't break the streak, and we don't sell a way to repair it. If there is ever something to pay for in Coupley, we want it to be something you like, not relief from a worry we created.",
          ],
        },
        {
          heading: "Two means two",
          paragraphs: [
            "A couple in Coupley has room for two people, and that limit is also kept by the database. It makes some things simpler. There are no roles, no administrators and nobody to moderate.",
            "It also leaves something without a clean answer: what happens to shared things when one person leaves. Today, what you wrote for both of you stays, without your name, and your cycle and your journal go away with your account. We are not sure there is a perfect rule for that. There probably isn't one outside of the app either.",
          ],
        },
      ],
    },
    es: {
      slug: "una-app-para-dos-con-secretos",
      title: "Una app para dos también necesita secretos",
      summary: "Coupley es una app privada para parejas. Lo interesante no era qué compartir, sino qué puede guardarse cada uno, y quién se encarga de que se cumpla.",
      intro: [
        "Lo fácil al hacer una app de pareja es compartirlo todo. Dos personas, una cuenta, ningún secreto. Suena romántico durante unos cinco minutos.",
        "Coupley reúne en un sitio para dos el calendario, la lista de la compra, el chat, las cosas de los niños y un diario. Algunas son de los dos sin discusión. Nadie necesita intimidad frente a la leche. Otras nos hicieron parar a pensar.",
      ],
      sections: [
        {
          heading: "Primero contestas, luego miras",
          paragraphs: [
            "Cada día la app os hace la misma pregunta a los dos. Puedes ver que tu pareja ha contestado, pero no qué ha dicho, hasta que escribes tu respuesta.",
            "Sin esa regla, el segundo siempre responde al primero. Le da la razón, o suaviza lo que iba a decir. Con ella salen dos respuestas sinceras y, a veces, una conversación más larga de lo que merecía la pregunta.",
          ],
        },
        {
          heading: "Un diario que no se lee por defecto",
          paragraphs: [
            "Cada entrada del diario es de quien la escribe. La otra persona solo puede leerla si su autor lo decide, entrada por entrada. Con el ciclo menstrual pasa algo parecido: quien lo apunta elige si su pareja no ve nada, solo la fase actual o todo. Se empieza por nada.",
            "Esto lo hace cumplir la base de datos, no la pantalla. Esconder un botón es fácil, y también lo es equivocarse en la siguiente versión. Si la regla vive junto a los datos, una pantalla que se olvide de comprobarla no enseña nada que no deba.",
          ],
        },
        {
          heading: "Lejos, pero sin mapa",
          paragraphs: [
            "A las parejas que viven separadas les gusta ver a cuánta distancia están. Se puede hacer con la posición exacta de los dos móviles, a todas horas. No queríamos construir un rastreador con un corazón encima.",
            "Así que cada uno decide si comparte, y lo que comparte es una ciudad. La distancia solo aparece cuando os separan cinco kilómetros o más, porque para dos personas en el mismo sofá es ruido. Puedes dejar de compartir cuando quieras, y el historial de ciudades lo borras tú.",
          ],
        },
        {
          heading: "Rachas sin chantaje",
          paragraphs: [
            "Coupley cuenta los días seguidos en los que los dos habéis contestado la pregunta. Es agradable de ver, y también un truco muy conocido para que la gente abra una app por miedo a perder un número.",
            "Nos quedamos con el número y quitamos la amenaza. Fallar un día a la semana no rompe la racha, y no vendemos una forma de repararla. Si algún día hay algo que pagar en Coupley, queremos que sea algo que te guste, no el alivio de una preocupación que hemos creado nosotros.",
          ],
        },
        {
          heading: "Dos son dos",
          paragraphs: [
            "En una pareja de Coupley caben dos personas, y ese límite también lo guarda la base de datos. Simplifica algunas cosas. No hay papeles, ni administradores, ni nadie a quien moderar.",
            "Y deja algo sin una respuesta limpia: qué pasa con lo compartido cuando uno se va. Hoy, lo que escribiste para los dos se queda, sin tu nombre, y tu ciclo y tu diario se van con tu cuenta. No estamos seguros de que haya una regla perfecta para eso. Seguramente tampoco la hay fuera de la app.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-31",
    product: "hive",
    en: {
      slug: "we-signed-the-wrong-text",
      title: "We signed every word, and some of the words were wrong",
      summary: "HIVE signs each piece of text it collects, so that nobody can alter it later. Then we found out that we were altering it ourselves, one space at a time.",
      intro: [
        "HIVE is our open-source engine for giving language models text they can trace. Small programs we call bees read public sources, cut the text into pieces and sign each piece with a cryptographic key. Another program, the queen, checks the signatures and looks for the right pieces when somebody asks a question.",
        "The promise is simple to say: the text you receive is the text that was collected, and you can prove it. For months the second half of that sentence was true and the first half had a hole in it.",
      ],
      sections: [
        {
          heading: "A space after every period",
          paragraphs: [
            "Before signing, a long text has to be cut into pieces of a manageable size, and it is better to cut between sentences. Our program looked for the end of a sentence in the obvious way: a period, a question mark, an exclamation mark. Then it put the pieces back together with a space in between.",
            "It works with novels. It doesn't work with \"21.9.2022\", which became \"21. 9. 2022\", nor with point \"4.6.\" of a document, which became \"4. 6.\". Nobody noticed on encyclopedia articles. It came to light with European laws, where the number of a point is the address of the rule.",
          ],
        },
        {
          heading: "The signature was perfect",
          paragraphs: [
            "Every one of those pieces passed verification. Of course it did. The signature guarantees that nothing has changed since the moment of signing, and the damage had been done a moment earlier, by us.",
            "It is an easy mistake to make when you work with cryptography. You get used to thinking that a verified text is a correct one. It is only an intact one.",
          ],
        },
        {
          heading: "Cutting without touching",
          paragraphs: [
            "The new version follows a stricter rule. A sentence ends only where a period is followed by a space, and that space is the only thing the cut may consume. Everything else has to come out exactly as it went in, so each piece can be found, letter by letter, in the text it was cut from.",
            "Not quite everything, to be precise. Before cutting we still tidy up repeated spaces and line breaks. We say so in the documentation, because \"exactly as in the original\" is the kind of phrase that got us here.",
            "The change came with a cost. A different cut gives a different fingerprint, so the affected pieces had to be collected and signed again.",
          ],
        },
        {
          heading: "Two witnesses are better than one",
          paragraphs: [
            "The fingerprint has another use. If two independent bees collect the same passage and cut it in the same way, they get the same fingerprint, and the queen can count how many of them signed it. A passage with several witnesses can rank above one that has a single source.",
            "We built that, and we have to admit that we have hardly seen it work. In our own public demo the two bees read different sources, so they never coincided and every count was one. It is ready, it is switched off by default, and it is waiting for a network with more bees than ours.",
          ],
        },
        {
          heading: "Where it is today",
          paragraphs: [
            "HIVE was born as a network with no center, in which anyone could contribute. That part is still there, but the use that has taken root is another one: closed collections in which it matters where each sentence comes from. Acquis, our tool for European law, runs on it.",
            "We switched off the public demo in December. The code is still open, it can be installed with one command, and the list of what doesn't work yet is in the repository next to the list of what does.",
          ],
        },
      ],
    },
    es: {
      slug: "firmamos-el-texto-equivocado",
      title: "Firmamos cada palabra, y algunas estaban mal",
      summary: "HIVE firma cada trozo de texto que recoge, para que nadie pueda alterarlo después. Luego descubrimos que lo estábamos alterando nosotros, espacio a espacio.",
      intro: [
        "HIVE es nuestro motor de código abierto para dar a los modelos de lenguaje textos que se puedan rastrear. Unos programas pequeños que llamamos abejas leen fuentes públicas, cortan el texto en trozos y firman cada uno con una clave criptográfica. Otro programa, la reina, comprueba las firmas y busca los trozos adecuados cuando alguien pregunta algo.",
        "La promesa es fácil de decir: el texto que recibes es el que se recogió, y puedes demostrarlo. Durante meses, la segunda mitad de esa frase fue cierta y la primera tuvo un agujero.",
      ],
      sections: [
        {
          heading: "Un espacio después de cada punto",
          paragraphs: [
            "Antes de firmar hay que cortar los textos largos en trozos manejables, y es mejor cortar entre frases. Nuestro programa buscaba el final de una frase de la forma evidente: un punto, una interrogación, una exclamación. Después volvía a unir las piezas con un espacio en medio.",
            "Con una novela funciona. Con «21.9.2022» no, porque se convertía en «21. 9. 2022», ni con el punto «4.6.» de un documento, que pasaba a ser «4. 6.». En los artículos de enciclopedia nadie lo notó. Salió a la luz con las leyes europeas, donde el número de un punto es la dirección de la norma.",
          ],
        },
        {
          heading: "La firma era perfecta",
          paragraphs: [
            "Todos esos trozos pasaban la comprobación. Claro que la pasaban. La firma garantiza que nada ha cambiado desde el momento de firmar, y el daño se había hecho un momento antes, y lo habíamos hecho nosotros.",
            "Es un error fácil cuando trabajas con criptografía. Te acostumbras a pensar que un texto verificado es un texto correcto. Solo es un texto intacto.",
          ],
        },
        {
          heading: "Cortar sin tocar",
          paragraphs: [
            "La versión nueva sigue una regla más estricta. Una frase solo termina donde hay un punto seguido de un espacio, y ese espacio es lo único que el corte puede consumir. Todo lo demás tiene que salir como entró, de modo que cada trozo se pueda encontrar, letra por letra, en el texto del que se cortó.",
            "No del todo, para ser exactos. Antes de cortar seguimos arreglando los espacios repetidos y los saltos de línea. Lo decimos en la documentación, porque «exactamente como en el original» es el tipo de frase que nos trajo hasta aquí.",
            "El cambio tuvo un coste. Un corte distinto da una huella distinta, así que hubo que recoger y firmar otra vez los trozos afectados.",
          ],
        },
        {
          heading: "Mejor dos testigos que uno",
          paragraphs: [
            "La huella sirve para algo más. Si dos abejas independientes recogen el mismo pasaje y lo cortan igual, obtienen la misma huella, y la reina puede contar cuántas lo han firmado. Un pasaje con varios testigos puede quedar por delante de otro con una sola fuente.",
            "Lo construimos, y hay que admitir que apenas lo hemos visto funcionar. En nuestra demo pública las dos abejas leían fuentes diferentes, así que nunca coincidían y todas las cuentas daban uno. Está listo, viene apagado de fábrica y espera una red con más abejas que la nuestra.",
          ],
        },
        {
          heading: "Dónde está hoy",
          paragraphs: [
            "HIVE nació como una red sin centro en la que cualquiera pudiera aportar. Esa parte sigue ahí, pero el uso que ha echado raíces es otro: colecciones cerradas en las que importa de dónde sale cada frase. Acquis, nuestra herramienta de derecho europeo, funciona sobre él.",
            "La demo pública la apagamos en diciembre. El código sigue abierto, se instala con una sola orden, y la lista de lo que aún no funciona está en el repositorio junto a la de lo que sí.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-31",
    product: "parlor",
    en: {
      slug: "the-impostor-should-know",
      title: "The impostor should know it's them",
      summary: "We rebuilt the hidden-role game in Parlor after getting its main rule wrong. What changed, and the small details that keep a secret in a room full of people.",
      intro: [
        "Parlor is a collection of party games played with phones. One of them, The Impostor, is an old idea: everybody at the table shares a secret word except one person, and the rest have to find out who it is.",
        "Our first version had a twist we were fond of. The impostor got a word too, a very similar one, and nobody was told who had the odd one. If the table had sushi, one player had ceviche. It worked, but it was not the game people expected when they read the name. So we made it again.",
      ],
      sections: [
        {
          heading: "Bluffing needs a bluffer",
          paragraphs: [
            "When nobody knows they are the impostor, nobody lies. You describe your word honestly and find out at the end that you were the problem. It is a pleasant puzzle, but the tension of the game lives somewhere else: in a person who knows, smiles and makes something up.",
            "In the new version the impostor sees no word at all, only the category. If the table has \"pizza\", the impostor knows it is food and nothing more. Everyone gives one clue in turn, and the impostor has to sound as if they knew. The old game is still there as a variant called Blind, and there is a harder one in which the impostor doesn't even see the category.",
          ],
        },
        {
          heading: "One last chance",
          paragraphs: [
            "Being caught used to be the end of the round. Now an impostor who is voted out gets twelve words from the category and one guess. If they pick the right one, they steal the round.",
            "That single rule changes how everybody else plays. A clue that is too clear proves that you know the word, but it also hands the word to the impostor. A clue that is too vague protects the word and makes you look guilty. Good rounds happen in the space between the two.",
            "The impostor is caught only if they get more votes than anybody else. A tie lets them go.",
          ],
        },
        {
          heading: "Hiding a card on a phone",
          paragraphs: [
            "A paper card has a back. A phone does not, and people play this sitting side by side on a sofa. So the secret stays face down until you tap it, and it turns itself over again after six seconds in case you forget.",
            "It also takes up exactly the same space whatever it says. If the impostor's card were taller, or a different color, a glance from across the table would be enough. For the same reason, when you type a clue that contains your own word the game refuses it, but it never tells the impostor that they have just written the secret word by chance. That refusal would be the best clue of the night.",
          ],
        },
        {
          heading: "Four hundred words, in pairs",
          paragraphs: [
            "There are 400 words in twenty categories, each in Spanish and English. They are written two by two, because the Blind variant needs lookalikes: omelette and fried egg, paella and risotto. Finding a pair that is close but not too close takes longer than finding the words.",
            "Each word also has three clues of its own. Those are for the bots, which fill the empty seats when you are short of people. When a bot is the impostor it has no word either, so it says something that would fit almost anything in the category, like \"tasty\". It is not a great liar. Then again, neither are most of our friends.",
          ],
        },
      ],
    },
    es: {
      slug: "el-impostor-tiene-que-saberlo",
      title: "El impostor tiene que saber que lo es",
      summary: "Rehicimos el juego de papeles secretos de Parlor porque nos habíamos equivocado en su regla principal. Qué cambió, y los detalles que guardan un secreto en una sala llena de gente.",
      intro: [
        "Parlor es una colección de juegos de grupo que se juegan con el móvil. Uno de ellos, El impostor, parte de una idea conocida: toda la mesa comparte una palabra secreta menos una persona, y los demás tienen que descubrir quién es.",
        "Nuestra primera versión tenía un giro que nos gustaba. El impostor también recibía una palabra, muy parecida, y a nadie se le decía quién tenía la distinta. Si la mesa tenía sushi, alguien tenía ceviche. Funcionaba, pero no era el juego que la gente esperaba al leer el nombre. Así que lo hicimos de nuevo.",
      ],
      sections: [
        {
          heading: "Para que haya farol, alguien tiene que mentir",
          paragraphs: [
            "Si nadie sabe que es el impostor, nadie miente. Describes tu palabra con toda sinceridad y al final descubres que el problema eras tú. Es un acertijo agradable, pero la tensión de este juego está en otra parte: en una persona que lo sabe, sonríe e improvisa.",
            "En la versión nueva el impostor no ve ninguna palabra, solo la categoría. Si la mesa tiene «pizza», sabe que es comida y nada más. Cada uno da una pista por turnos, y el impostor tiene que sonar como si lo supiera. El juego de antes sigue ahí, como una variante que se llama A ciegas, y hay otra más difícil en la que el impostor no ve ni la categoría.",
          ],
        },
        {
          heading: "Una última oportunidad",
          paragraphs: [
            "Antes, que te pillaran era el final de la ronda. Ahora, el impostor descubierto ve doce palabras de la categoría y puede elegir una. Si acierta, se queda con la ronda.",
            "Esa regla cambia cómo juegan todos los demás. Una pista demasiado clara demuestra que conoces la palabra, pero también se la regala al impostor. Una demasiado vaga la protege y te hace parecer culpable. Las buenas rondas ocurren entre una cosa y la otra.",
            "Al impostor solo se le pilla si tiene más votos que nadie. Con un empate, se libra.",
          ],
        },
        {
          heading: "Esconder una carta en un móvil",
          paragraphs: [
            "Una carta de papel tiene dorso. Un móvil no, y a esto se juega codo con codo en un sofá. Por eso el secreto está boca abajo hasta que lo tocas, y se vuelve a tapar solo a los seis segundos por si se te olvida.",
            "Además ocupa exactamente lo mismo diga lo que diga. Si la carta del impostor fuera más alta, o de otro color, bastaría una mirada desde el otro lado de la mesa. Por la misma razón, si escribes una pista que contiene tu propia palabra el juego no la acepta, pero nunca avisa al impostor de que acaba de escribir la palabra secreta por casualidad. Ese aviso sería la mejor pista de la noche.",
          ],
        },
        {
          heading: "Cuatrocientas palabras, por parejas",
          paragraphs: [
            "Hay 400 palabras en veinte categorías, todas en español y en inglés. Están escritas de dos en dos, porque la variante A ciegas necesita parecidos: tortilla y huevo frito, paella y risotto. Encontrar una pareja cercana, pero no demasiado, cuesta más que encontrar las palabras.",
            "Cada palabra lleva también tres pistas propias. Son para los bots, que ocupan los asientos libres cuando falta gente. Si a un bot le toca ser el impostor tampoco tiene palabra, así que dice algo que valdría para casi cualquier cosa de la categoría, como «rico». No miente muy bien. La mayoría de nuestros amigos tampoco.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-31",
    product: "parlor",
    en: {
      slug: "a-tv-that-knows-nothing",
      title: "A TV that knows nothing",
      summary: "Parlor can put a game on the big screen while everybody plays on their phone. The rule that keeps the TV useful, optional and unable to spoil a secret.",
      intro: [
        "Parlor has a hundred party games, and you play all of them from your phone. If there is a television or a tablet nearby, you can open the room there too and the game becomes a show. Deciding what that screen may and may not do took us several attempts.",
      ],
      sections: [
        {
          heading: "The phone is the whole game",
          paragraphs: [
            "The tempting design is to split things: the question on the TV, the buttons on the phone. It looks great in a demo. It also means that a group in a park, on a train or in a kitchen cannot play, and we think most rooms will have no big screen at all.",
            "So we settled on one rule for every game. The phone always shows everything you need, and it doesn't change when a TV joins. The TV shows the same thing, larger, for everybody. You can turn it on in the middle of the evening or switch it off, and nobody has to learn anything new.",
          ],
        },
        {
          heading: "A spectator with no seat",
          paragraphs: [
            "Many of our games have secrets: a hidden role, a hand of dice, a word only one team may see. The television hangs where everybody can see it, so it must never receive them.",
            "Hiding a secret on the screen is not enough, because it would still have been sent. Instead, the server treats the TV as a guest without a seat. Each phone gets the view of its own player, and the TV gets the view of nobody: only what the whole table already knows. If something is secret, it does not reach the TV in the first place.",
            "With a hundred games, that is easy to break by accident. So there is an automatic test that starts every one of them with several players, moves through its rounds and compares what the TV was told with what the players were told. If the TV has learned something that some player does not know, the test fails and names the game.",
          ],
        },
        {
          heading: "Choosing out of a hundred",
          paragraphs: [
            "The other problem of having many games is choosing. Our first lobby showed all of them as a wall of tiles, and it was overwhelming. Now there is one big button that draws a game, and a list with a search box for people who already know what they want.",
            "The draw is not completely random. It only offers games that suit the number of people in the room, and it leaves two seats free, so a friend who arrives late can still join. Nothing comes up twice until everything else has had its turn. A few games are about knowing each other, so they never come up for somebody playing alone with bots. And the murder mystery is never drawn, because it is long and deserves to be chosen.",
          ],
        },
        {
          heading: "Everybody sees the same reel",
          paragraphs: [
            "The draw happens on the server, not on the phone of whoever pressed the button. That way every phone and the TV spin at once and stop on the same game. It is a small thing, but it turns a menu into a moment: people look up, complain about the result and ask for another one.",
          ],
        },
      ],
    },
    es: {
      slug: "una-tele-que-no-sabe-nada",
      title: "Una tele que no sabe nada",
      summary: "Parlor puede poner la partida en la pantalla grande mientras cada uno juega con su móvil. La regla que hace que la tele sea útil, opcional e incapaz de contar un secreto.",
      intro: [
        "Parlor tiene cien juegos de grupo, y todos se juegan desde el móvil. Si hay una tele o una tableta cerca, puedes abrir la sala también ahí y la partida se convierte en un concurso. Decidir qué puede hacer esa pantalla, y qué no, nos llevó varios intentos.",
      ],
      sections: [
        {
          heading: "El móvil es el juego entero",
          paragraphs: [
            "Lo tentador es repartir: la pregunta en la tele y los botones en el móvil. En una demostración queda muy bien. También significa que un grupo en un parque, en un tren o en una cocina no puede jugar, y creemos que la mayoría de las salas no tendrá pantalla grande.",
            "Así que nos quedamos con una sola regla para todos los juegos. El móvil enseña siempre todo lo que necesitas y no cambia porque haya una tele. La tele enseña lo mismo, en grande, para todos. Puedes encenderla a mitad de la noche o apagarla, y nadie tiene que aprender nada nuevo.",
          ],
        },
        {
          heading: "Un espectador sin asiento",
          paragraphs: [
            "Muchos de nuestros juegos tienen secretos: un papel oculto, unos dados tapados, una palabra que solo puede ver un equipo. La tele está donde todos la ven, así que no debe recibirlos nunca.",
            "Esconder el secreto en la pantalla no basta, porque ya se habría enviado. Lo que hace el servidor es tratar a la tele como a un invitado sin asiento. Cada móvil recibe lo que puede ver su jugador, y la tele recibe lo que puede ver nadie en particular: solo lo que ya sabe toda la mesa. Si algo es secreto, a la tele ni le llega.",
            "Con cien juegos, eso es fácil de romper sin querer. Por eso hay una prueba automática que empieza cada uno con varios jugadores, avanza por sus rondas y compara lo que se le ha contado a la tele con lo que se les ha contado a ellos. Si la tele se ha enterado de algo que algún jugador no sabe, la prueba falla y dice en qué juego.",
          ],
        },
        {
          heading: "Elegir entre cien",
          paragraphs: [
            "El otro problema de tener muchos juegos es elegir. Nuestra primera sala los enseñaba todos en un muro de casillas, y abrumaba. Ahora hay un botón grande que sortea un juego, y una lista con buscador para quien ya sabe lo que quiere.",
            "El sorteo no es del todo al azar. Solo ofrece juegos que encajan con la gente que hay en la sala, y deja dos asientos libres para que pueda entrar quien llegue tarde. Nada se repite hasta que ha salido todo lo demás. Algunos juegos van de conocerse, así que nunca le tocan a quien juega a solas con bots. Y el misterio del asesinato no sale nunca, porque es largo y merece que alguien lo elija.",
          ],
        },
        {
          heading: "Todos ven girar la misma ruleta",
          paragraphs: [
            "El sorteo se hace en el servidor, no en el móvil de quien pulsó el botón. Así todos los móviles y la tele giran a la vez y se paran en el mismo juego. Es poca cosa, pero convierte un menú en un momento: la gente levanta la vista, protesta por el resultado y pide otro.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-31",
    product: "lumen-rise",
    en: {
      slug: "a-combo-you-can-trust",
      title: "A combo you can trust",
      summary: "Lumen Rise counts chains of matches. Counting them was easy. Making the number feel earned took us several versions.",
      intro: [
        "Lumen Rise is a puzzle about sending light to the surface of the sea. Glowing blocks, the lumens, sink and pile up in seven columns. Line up three of the same color and they ignite, lift off and carry everything on top of them. While that block is in the air you can make another match inside it, and it climbs higher.",
        "Those matches in a row are a chain: x2, x3, x4. The number is large, and the points depend on it. For a while, players could not say why it went up. Neither, sometimes, could we.",
      ],
      sections: [
        {
          heading: "The number that climbed by itself",
          paragraphs: [
            "At first there was one chain for the whole board. Any match, in any column, added a link as long as it came soon enough after the last one. On a busy board that happens all the time, so the counter would drift up to x12 while you were looking somewhere else.",
            "It was generous, and it meant nothing. If a number grows whatever you do, you stop reading it.",
            "So every block now carries its own chain, painted next to it as it flies. A match in another column starts its own count. The large counter at the top shows the highest chain still in play, and you can always point to the block it belongs to.",
          ],
        },
        {
          heading: "Only what you did counts",
          paragraphs: [
            "The second question was which matches are yours. Lumens keep falling, so some lines form by accident. We let those launch, because it is fun, but they don't raise the chain.",
            "To tell the two apart, the game remembers which lumens you moved in the last three seconds. That sounded reasonable until we noticed that a simple launch takes about three seconds to go up and come down. The block landed, matched again and was counted as a second move, thanks to the very lumens you had used to launch it. Now only what you move after take-off can raise a chain.",
          ],
        },
        {
          heading: "Time to think while things fall",
          paragraphs: [
            "A block that doesn't reach the surface falls back. If its light went out the moment it landed, there would be nothing to do except watch. Instead it stays lit for four seconds, with a ring that empties around each lumen. If you had left matching colors waiting below, or you slide one in just in time, it lights up again and continues the chain it had.",
            "That is the move we like best, because you prepare it. While the block is in the air, a shadow marks where each lit lumen will land, and it glows if a partner of the same color is waiting there.",
          ],
        },
        {
          heading: "The same board for everybody",
          paragraphs: [
            "You can only drag a lumen up and down inside its column, never sideways. That limit is the whole puzzle: you work with whatever falls in each column. It also makes the controls simple enough for a thumb.",
            "Every phone gets the same board size, even if a taller screen could show more rows, because otherwise the rankings would compare different games. In the daily challenge everybody receives the same lumens, and the permanent upgrades you have earned are switched off. And each color has its own symbol, so you don't need to tell the colors apart to play.",
          ],
        },
      ],
    },
    es: {
      slug: "una-cadena-de-la-que-fiarse",
      title: "Una cadena de la que fiarse",
      summary: "Lumen Rise cuenta cadenas de jugadas. Contarlas era fácil. Que el número parezca merecido nos costó varias versiones.",
      intro: [
        "Lumen Rise es un puzle que va de mandar luz a la superficie del mar. Unos bloques brillantes, los lúmenes, se hunden y se apilan en siete columnas. Si alineas tres del mismo color, se encienden, despegan y se llevan todo lo que tienen encima. Mientras ese bloque vuela puedes hacer otra línea dentro de él, y sube más.",
        "Esas jugadas seguidas son una cadena: x2, x3, x4. El número sale en grande y de él dependen los puntos. Durante un tiempo, quien jugaba no sabía decir por qué subía. A veces, nosotros tampoco.",
      ],
      sections: [
        {
          heading: "El número que subía solo",
          paragraphs: [
            "Al principio había una sola cadena para todo el tablero. Cualquier línea, en cualquier columna, sumaba un eslabón si llegaba poco después de la anterior. En un tablero lleno eso pasa sin parar, así que el contador se iba hasta x12 mientras tú mirabas a otro lado.",
            "Era generoso y no significaba nada. Si un número crece hagas lo que hagas, dejas de leerlo.",
            "Por eso ahora cada bloque lleva su propia cadena, pintada a su lado mientras vuela. Una línea en otra columna empieza su propia cuenta. El contador grande de arriba enseña la cadena más alta que sigue en juego, y siempre puedes señalar de qué bloque es.",
          ],
        },
        {
          heading: "Solo cuenta lo que haces tú",
          paragraphs: [
            "La segunda pregunta era qué jugadas son tuyas. Los lúmenes no dejan de caer, así que algunas líneas se forman por casualidad. Esas las dejamos despegar, porque es divertido, pero no suben la cadena.",
            "Para distinguirlas, el juego recuerda qué lúmenes has movido en los últimos tres segundos. Parecía razonable, hasta que vimos que un despegue sencillo tarda unos tres segundos en subir y bajar. El bloque se posaba, volvía a alinearse y contaba como otra jugada, gracias a los mismos lúmenes con los que lo habías lanzado. Ahora solo puede subir la cadena lo que mueves después del despegue.",
          ],
        },
        {
          heading: "Tiempo para pensar mientras cae",
          paragraphs: [
            "Un bloque que no llega a la superficie vuelve a caer. Si se apagara nada más posarse, solo quedaría mirar. En vez de eso sigue encendido cuatro segundos, con un aro que se vacía alrededor de cada lumen. Si habías dejado debajo colores iguales esperando, o colocas uno justo a tiempo, se enciende otra vez y sigue con la cadena que traía.",
            "Es la jugada que más nos gusta, porque se prepara. Mientras el bloque está en el aire, una sombra marca dónde va a caer cada lumen encendido, y brilla si allí le espera uno de su color.",
          ],
        },
        {
          heading: "El mismo tablero para todo el mundo",
          paragraphs: [
            "Un lumen solo se arrastra arriba y abajo dentro de su columna, nunca hacia los lados. Ese límite es el puzle entero: te las arreglas con lo que cae en cada columna. Y hace que se pueda jugar con un pulgar.",
            "El tablero mide lo mismo en todos los móviles, aunque en una pantalla más alta cupieran más filas, porque si no la clasificación compararía juegos distintos. En el reto del día todos reciben los mismos lúmenes, y las mejoras permanentes que hayas conseguido no cuentan. Y cada color tiene su propio símbolo, así que no hace falta distinguir los colores para jugar.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-31",
    product: "acquis",
    en: {
      slug: "which-version-of-the-law",
      title: "Which version of the law are you reading?",
      summary: "One article of the EU's AI Act gives two different answers depending on the version you open. A real example, and how Acquis deals with it.",
      intro: [
        "Ask when the European AI Act starts to apply to high-risk systems and you will find two confident answers. Both were right at some point. Only one is right today.",
        "Acquis is our tool for questions like this one. It gives an AI assistant the text of the law, with its exact citation, so that it doesn't have to remember it. This case shows why the text alone is not enough.",
      ],
      sections: [
        {
          heading: "The same article, twice",
          paragraphs: [
            "Article 113 of the AI Act, Regulation (EU) 2024/1689, sets the dates. The text published in 2024 says that the Regulation \"shall apply from 2 August 2026\", with a few exceptions. One of them leaves part of the high-risk rules, those of Article 6(1), for 2 August 2027.",
            "The consolidated text of 27 July 2026 keeps that opening sentence and changes the exceptions. The main high-risk sections now apply from 2 December 2027 for the systems listed in Annex III, and from 2 August 2028 for those under Annex I.",
            "Somebody reading the 2024 version would plan for a deadline that has moved by more than a year. And nothing on the page would look wrong: it is an official text, on an official website, with the right article number.",
          ],
        },
        {
          heading: "Why an assistant gets this wrong",
          paragraphs: [
            "A language model learns from what was written up to a certain day. For two years, most of what was written about these dates described the first version, so that is what a model tends to repeat. It isn't inventing anything. It is remembering a law that has been amended.",
            "A web search helps, but only partly. The old articles are still online, and they are well written.",
          ],
        },
        {
          heading: "Keep both, and say which is which",
          paragraphs: [
            "Acquis doesn't delete the old version. It keeps each one with its dates and marks which is in force. If you ask without a date, you get the current text. If you ask what the article said on 1 January 2026, you get the one from then, which matters when you are reviewing a decision taken at that time.",
            "Every answer carries the act, the article, the date of the consolidated version and a link to EUR-Lex, the official site. The link is there so that you don't have to believe us.",
          ],
        },
        {
          heading: "What a signature proves",
          paragraphs: [
            "Each fragment of law is signed when it enters our collection, and the signature can be checked later. We try to be precise about what that means. It proves that the text has not changed since we stored it. It does not prove that we read the original correctly. For that there are tests against the official files, and there is the link.",
          ],
        },
        {
          heading: "What it doesn't do",
          paragraphs: [
            "The collection covers fourteen acts of EU digital law, including the AI Act, the GDPR, NIS2 and DORA. Outside of them, the right answer is that the text is not there. It holds the English versions only. And it returns the law, not legal advice: deciding what it means for your company is still a job for a person.",
          ],
        },
      ],
    },
    es: {
      slug: "que-version-de-la-ley",
      title: "¿Qué versión de la ley estás leyendo?",
      summary: "Un artículo del Reglamento europeo de IA da dos respuestas distintas según la versión que abras. Un ejemplo real, y cómo lo resuelve Acquis.",
      intro: [
        "Pregunta cuándo empieza a aplicarse el Reglamento europeo de IA a los sistemas de alto riesgo y encontrarás dos respuestas muy seguras. Las dos fueron correctas en algún momento. Hoy solo lo es una.",
        "Acquis es nuestra herramienta para preguntas como esta. Le da a un asistente de IA el texto de la ley, con su cita exacta, para que no tenga que recordarlo. Este caso enseña por qué el texto, por sí solo, no basta.",
      ],
      sections: [
        {
          heading: "El mismo artículo, dos veces",
          paragraphs: [
            "El artículo 113 del Reglamento de IA, el (UE) 2024/1689, fija las fechas. El texto publicado en 2024 dice que se aplica desde el 2 de agosto de 2026, con algunas excepciones. Una de ellas deja una parte de las reglas de alto riesgo, las del artículo 6, apartado 1, para el 2 de agosto de 2027.",
            "El texto consolidado de 27 de julio de 2026 mantiene esa primera frase y cambia las excepciones. Las secciones principales sobre alto riesgo se aplican ahora desde el 2 de diciembre de 2027 a los sistemas del anexo III, y desde el 2 de agosto de 2028 a los del anexo I.",
            "Quien lea la versión de 2024 se preparará para un plazo que se ha movido más de un año. Y nada en la página le parecerá raro: es un texto oficial, en una web oficial, con el número de artículo correcto.",
          ],
        },
        {
          heading: "Por qué un asistente se equivoca aquí",
          paragraphs: [
            "Un modelo de lenguaje aprende de lo que se había escrito hasta cierto día. Durante dos años, casi todo lo que se escribió sobre estas fechas describía la primera versión, así que eso es lo que un modelo tiende a repetir. No se inventa nada. Recuerda una ley que ya se ha modificado.",
            "Buscar en internet ayuda, pero solo en parte. Los artículos antiguos siguen ahí, y están bien escritos.",
          ],
        },
        {
          heading: "Guardar las dos y decir cuál es cuál",
          paragraphs: [
            "Acquis no borra la versión antigua. Guarda cada una con sus fechas y marca cuál está en vigor. Si preguntas sin fecha, recibes el texto actual. Si preguntas qué decía el artículo el 1 de enero de 2026, recibes el de entonces, que es lo que hace falta para revisar una decisión tomada en aquel momento.",
            "Cada respuesta lleva la norma, el artículo, la fecha de la versión consolidada y un enlace a EUR-Lex, la web oficial. El enlace está para que no tengas que creernos.",
          ],
        },
        {
          heading: "Qué demuestra una firma",
          paragraphs: [
            "Cada fragmento de ley se firma cuando entra en nuestra colección, y la firma se puede comprobar después. Procuramos ser precisos con lo que eso significa. Demuestra que el texto no ha cambiado desde que lo guardamos. No demuestra que leyéramos bien el original. Para eso están las pruebas contra los archivos oficiales, y está el enlace.",
          ],
        },
        {
          heading: "Lo que no hace",
          paragraphs: [
            "La colección cubre catorce normas de derecho digital de la UE, entre ellas el Reglamento de IA, el RGPD, la NIS2 y DORA. Fuera de ellas, la respuesta correcta es que el texto no está. Solo tiene las versiones en inglés. Y devuelve la ley, no asesoramiento legal: decidir qué significa para tu empresa sigue siendo trabajo de una persona.",
          ],
        },
      ],
    },
  },
  {
    date: "2026-12-28",
    product: "grumbo",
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
    product: "grumbo",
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
    product: "grumbo",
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
    product: "grumbo",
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
