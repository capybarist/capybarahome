"use client";
import { ArrowLeft, ArrowUpRight, CalendarHeart, HeartHandshake, Lock, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { COUPLEY, COUPLEY_APP_URL } from "@/lib/coupley";
import { CapybaraMark } from "@/components/CapybaraMark";

const MAIN_SITE = "https://www.capybaralabs.tech";

// The store screenshots (from capybarist/coupley apps/mobile/store, resized),
// one set per language. Each already carries its own headline.
const SHOTS = [
  { file: "1-home", es: "Inicio: lo de hoy de un vistazo", en: "Home: today at a glance" },
  { file: "2-us", es: "Nosotros: cómo estáis hoy", en: "Us: how you both are today" },
  { file: "3-calendar", es: "Calendario compartido", en: "Shared calendar" },
  { file: "4-shopping", es: "Lista de la compra", en: "Shopping list" },
  { file: "5-chat", es: "Chat de la pareja", en: "Couple chat" },
  { file: "6-more", es: "Todo lo demás", en: "Everything else" },
];

const PILLARS = [
  {
    icon: CalendarHeart,
    es: { title: "Lo del día a día", items: ["Calendario compartido, con planes que se repiten y los de los niños.", "Lista de la compra que se actualiza al momento en los dos móviles.", "Menú de la semana, tareas de casa repartidas y gastos compartidos.", "Lo de los niños a mano: tallas, alergias, médicos y citas."] },
    en: { title: "Every day", items: ["A shared calendar, with repeating plans and the kids' ones.", "A shopping list that updates instantly on both phones.", "A weekly menu, shared chores and shared expenses.", "The kids' things at hand: sizes, allergies, doctors and appointments."] },
  },
  {
    icon: HeartHandshake,
    es: { title: "Para cuidaros", items: ["Cómo estáis hoy, «hoy necesito…», gracias y una pregunta cada día.", "Cartas que se abren el día que elijas y una charla corta cada semana.", "Un chat solo vuestro y un diario de recuerdos con fotos.", "Fechas importantes, citas pendientes y viajes."] },
    en: { title: "Look after each other", items: ["How you both are today, \"today I need…\", thanks and a question a day.", "Letters that open on the day you choose, and a short weekly talk.", "A chat just for you and a journal of memories with photos.", "Important dates, dates to go on and trips."] },
  },
  {
    icon: Lock,
    es: { title: "Privada de verdad", items: ["Solo la veis tú y tu pareja. Sin anuncios y sin vender datos.", "El ciclo y el diario son tuyos: los compartes solo si quieres.", "Descarga vuestros datos o borra tu cuenta cuando quieras.", "Entras con tu email, sin contraseñas."] },
    en: { title: "Truly private", items: ["Only you and your partner see it. No ads, no selling data.", "Your cycle and your journal are yours, shared only if you want.", "Download your data or delete your account whenever you like.", "Sign in with your email, no passwords."] },
  },
];

export function CoupleyLanding() {
  const { lang, setLang } = useI18n();
  const en = lang === "en";
  const l = en ? "en" : "es";

  return (
    <div id="top" className="coupley-bg flex-1 flex flex-col">
      {/* ── Way back to the parent brand ── */}
      <a href={MAIN_SITE}
        className="group block border-b border-[var(--c-line)] bg-white/50 text-[var(--c-ink-2)] hover:text-[var(--c-ink)] transition-colors">
        <span className="mx-auto max-w-6xl px-4 sm:px-6 h-10 flex items-center gap-2 text-sm">
          <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
          <CapybaraMark className="h-4 w-auto text-[#6b3fa0]" />
          <span>{en ? "Back to" : "Volver a"} <span className="font-semibold text-[var(--c-ink)]">capybara <span className="text-[#6b3fa0]">labs</span></span></span>
        </span>
      </a>

      {/* ── Top bar ── */}
      <header className="mx-auto w-full max-w-6xl px-4 sm:px-6 h-20 flex items-center justify-between">
        <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Coupley">
          <img src="/coupley/icon.svg" alt="" className="h-10 w-10 rounded-xl shadow-sm" />
          <span className="font-coupley text-2xl max-[359px]:hidden">Coupley</span>
        </a>
        <div className="flex items-center gap-3 text-sm">
          <div className="inline-flex rounded-full border border-[var(--c-line)] bg-white/70 p-0.5" role="group" aria-label={en ? "Language" : "Idioma"}>
            {(["es", "en"] as const).map((x) => (
              <button key={x} type="button" onClick={() => setLang(x)} aria-pressed={lang === x}
                className={`rounded-full px-2.5 py-1 font-medium uppercase transition-colors ${lang === x ? "bg-[var(--c-rose-2)] text-white" : "text-[var(--c-ink-2)] hover:text-[var(--c-ink)]"}`}>
                {x}
              </button>
            ))}
          </div>
          <a href={COUPLEY.signIn}
            className="rounded-full bg-[var(--c-rose-2)] px-4 py-2 font-semibold text-white hover:bg-[var(--c-rose-3)] transition-colors">
            {en ? "Sign in" : "Entrar"}
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 pt-6 pb-16 sm:pt-12 sm:pb-24 grid gap-12 md:grid-cols-[1.1fr_1fr] items-center">
        <FloatingHearts />
        <div className="relative">
          <NowPill en={en} />
          <h1 className="font-coupley mt-5 text-5xl sm:text-6xl leading-[0.98]">
            {en ? <>Everything for<br /><span className="text-[var(--c-rose-2)]">the two of you.</span></>
                : <>Todo lo de la pareja,<br /><span className="text-[var(--c-rose-2)]">juntos.</span></>}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--c-ink-2)]">
            {en
              ? "Your shared calendar, the shopping list, your chat and the kids' things in one place, plus small daily gestures to look after each other. Private: just the two of you."
              : "El calendario de los dos, la compra, el chat y lo de los niños en un mismo sitio. Y pequeños gestos cada día para cuidaros. Privada: solo para vosotros dos."}
          </p>
          <StoreButtons en={en} />
          <p className="mt-4 text-sm text-[var(--c-ink-2)]">
            {en ? "Free, no ads. Out now on Android, coming soon to iPhone." : "Gratis y sin anuncios. Ya en Android, muy pronto en iPhone."}
          </p>
        </div>
        <div className="relative flex justify-center md:justify-end">
          <div className="relative w-[250px] sm:w-[290px]">
            <img src={`/coupley/${l}/2-us.jpg`} alt="" aria-hidden
              className="absolute -left-16 top-10 w-[78%] rotate-[-8deg] rounded-[1.75rem] shadow-[0_30px_60px_-25px_rgba(120,20,60,.45)] opacity-90 hidden sm:block" />
            <img src={`/coupley/${l}/1-home.jpg`} alt={en ? SHOTS[0].en : SHOTS[0].es}
              className="relative w-full rotate-[3deg] rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(120,20,60,.55)] ring-1 ring-[var(--c-line)]" />
          </div>
        </div>
      </section>

      {/* ── What's inside ── */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 pb-20">
        <h2 className="font-coupley text-3xl sm:text-5xl max-w-2xl">
          {en ? "One app, made for two from the start." : "Una sola app, pensada para dos desde el principio."}
        </h2>
        <p className="mt-4 max-w-2xl text-[var(--c-ink-2)] leading-relaxed">
          {en
            ? "Invite your partner with a link and that's it: whatever one of you writes down, the other sees straight away."
            : "Invitas a tu pareja con un enlace y ya está: lo que uno apunta, el otro lo ve al momento."}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p) => {
            const c = en ? p.en : p.es;
            const Icon = p.icon;
            return (
              <article key={p.es.title} className="rounded-[1.75rem] bg-white/80 border border-[var(--c-line)] p-7 shadow-[0_20px_40px_-30px_rgba(120,20,60,.35)]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--c-blush)] text-[var(--c-rose-2)]">
                  <Icon size={24} />
                </span>
                <h3 className="font-coupley mt-5 text-2xl">{c.title}</h3>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[var(--c-ink-2)]">
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--c-rose)]" aria-hidden />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Screenshots ── */}
      <section className="pb-20" aria-label={en ? "Screenshots" : "Capturas"}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-coupley text-3xl sm:text-4xl">{en ? "Take a look" : "Échale un vistazo"}</h2>
        </div>
        <div className="coupley-strip mt-8 flex gap-5 overflow-x-auto px-4 sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pb-6">
          {SHOTS.map((s) => (
            <img key={s.file} src={`/coupley/${l}/${s.file}.jpg`} alt={en ? s.en : s.es} loading="lazy"
              className="w-[220px] sm:w-[250px] shrink-0 rounded-[1.75rem] ring-1 ring-[var(--c-line)] shadow-[0_24px_50px_-30px_rgba(120,20,60,.5)]" />
          ))}
        </div>
      </section>

      {/* ── Closing call ── */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#ea3d72] via-[#d3265d] to-[#8f1a42] px-6 py-12 sm:px-12 sm:py-16 text-white text-center">
          <span className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" aria-hidden />
          <span className="pointer-events-none absolute -left-10 -bottom-20 h-56 w-56 rounded-full bg-white/10" aria-hidden />
          <img src="/coupley/icon.svg" alt="" className="coupley-beat relative mx-auto h-20 w-20 rounded-[1.4rem] shadow-lg" />
          <h2 className="font-coupley relative mt-6 text-3xl sm:text-5xl">
            {en ? "Out now on Google Play" : "Ya en Google Play"}
          </h2>
          <p className="relative mt-4 mx-auto max-w-xl text-white/85 leading-relaxed">
            {en
              ? "The iPhone version is coming very soon. Want us to let you know the day it's out? Drop us a line."
              : "La versión para iPhone llega muy pronto. ¿Quieres que te avisemos el día que salga? Escríbenos."}
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <StoreButtons en={en} onDark />
          </div>
          <a href={`mailto:${COUPLEY.contact}?subject=Coupley`}
            className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
            <Mail size={16} /> {COUPLEY.contact}
          </a>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="mt-auto border-t border-[var(--c-line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-[var(--c-ink-2)]">
          <a href={MAIN_SITE} className="flex items-center gap-2.5 hover:text-[var(--c-ink)] transition-colors">
            <span>{en ? "made by" : "hecha por"}</span>
            <CapybaraMark className="h-5 w-auto text-[#6b3fa0]" />
            <span className="font-semibold text-[var(--c-ink)]">capybara <span className="text-[#6b3fa0]">labs</span></span>
          </a>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <a href={COUPLEY.privacy} className="hover:text-[var(--c-ink)]">{en ? "Privacy" : "Privacidad"}</a>
            <a href={COUPLEY.terms} className="hover:text-[var(--c-ink)]">{en ? "Terms" : "Términos"}</a>
            <a href={`mailto:${COUPLEY.contact}`} className="hover:text-[var(--c-ink)]">{en ? "Support" : "Soporte"}</a>
            <a href={COUPLEY_APP_URL} className="inline-flex items-center gap-0.5 hover:text-[var(--c-ink)]">
              {en ? "Web app" : "Versión web"} <ArrowUpRight size={13} />
            </a>
            <span className="opacity-70">© {new Date().getFullYear()} Capybara Labs LLC</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NowPill({ en }: { en: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-[var(--c-line)] px-3.5 py-1.5 text-sm font-medium text-[var(--c-rose-3)]">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--c-rose)] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--c-rose)]" />
      </span>
      {en ? "Out now on Google Play" : "Ya en Google Play"}
    </span>
  );
}

// ── Store buttons. Disabled ("Próximamente") until the store URLs exist. ──────
// When live, set COUPLEY.appStore / googlePlay in lib/coupley.ts and swap these
// for the official badges (developer.apple.com/app-store/marketing/guidelines).
function StoreButtons({ en, onDark }: { en: boolean; onDark?: boolean }) {
  const stores = [
    { key: "ios", href: COUPLEY.appStore, top: en ? "Download on the" : "Descárgala en la", name: "App Store", icon: <AppleIcon /> },
    { key: "android", href: COUPLEY.googlePlay, top: en ? "Get it on" : "Disponible en", name: "Google Play", icon: <PlayIcon /> },
  ];
  return (
    <div className={`flex flex-wrap gap-3 ${onDark ? "" : "mt-8"}`}>
      {stores.map((s) => {
        const inner = (
          <>
            {s.icon}
            <span className="text-left leading-tight">
              <span className="block text-[10px] opacity-80">{s.href ? s.top : (en ? "Soon on" : "Pronto en")}</span>
              <span className="block text-lg font-semibold -mt-0.5">{s.name}</span>
            </span>
          </>
        );
        const cls = `inline-flex items-center gap-2.5 rounded-xl bg-black text-white pl-3 pr-4 py-2 min-w-[160px] ${onDark ? "border border-white/30" : ""}`;
        return s.href
          ? <a key={s.key} href={s.href} target="_blank" rel="noopener" className={`${cls} hover:-translate-y-0.5 transition-transform`}>{inner}</a>
          : <span key={s.key} aria-disabled className={`${cls} opacity-60 cursor-not-allowed`} title={en ? "Coming soon" : "Próximamente"}>{inner}</span>;
      })}
    </div>
  );
}

/** A few soft hearts drifting behind the hero. */
function FloatingHearts() {
  const hearts = [
    { x: "-2%", y: "8%", s: 26, c: "#ff94b1", d: 0 },
    { x: "46%", y: "2%", s: 16, c: "#f8628b", d: 1.8 },
    { x: "40%", y: "78%", s: 22, c: "#ffc2d3", d: 3.2 },
    { x: "96%", y: "86%", s: 18, c: "#ff94b1", d: 1 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden>
      {hearts.map((h, i) => (
        <svg key={i} viewBox="0 0 24 24" className="coupley-drift absolute" style={{ left: h.x, top: h.y, width: h.s, height: h.s, animationDelay: `${h.d}s` }}>
          <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.8 4.5c2.2 0 3.9 1.2 5.2 3 1.3-1.8 3-3 5.2-3 3.8 0 5.9 3.8 4.4 7.2C19.5 16.4 12 21 12 21z" fill={h.c} />
        </svg>
      ))}
    </div>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.31-.89-2.33-3.55zM14.18 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
      <path d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l9.5-9.7-9.5-9.7z" fill="#32bbff" />
      <path d="M16.3 8.8 5 2.4c-.5-.3-1-.3-1.4-.1l9.5 9.7 3.2-3.2z" fill="#3ad29f" />
      <path d="M16.3 15.2 13.1 12l-9.5 9.7c.4.2.9.2 1.4-.1l11.3-6.4z" fill="#f43249" />
      <path d="m20.2 10.9-3.9-2.1-3.2 3.2 3.2 3.2 3.9-2.2c1.1-.6 1.1-1.5 0-2.1z" fill="#ffd400" />
    </svg>
  );
}
