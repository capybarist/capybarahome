import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, SUPPORT_EMAIL } from "../lumen-rise/LegalPage";

export const metadata: Metadata = {
  title: "Privacidad / Privacy",
  description: "Qué datos trata la web de Capybara Labs. / What data the Capybara Labs website handles.",
};

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
const lumen = "/lumen-rise/privacidad";
const grumbo = "https://grumbo.capybaralabs.tech/privacidad.html";
const parlor = "https://parlor.capybaralabs.tech/privacy.html";

export default function Privacy() {
  return (
    <LegalPage>
      <h1>Privacidad</h1>
      <p><em>Última actualización: 30 de diciembre de 2026.</em></p>
      <p><strong>Responsable:</strong> Capybara Labs LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, EE. UU. Contacto: {mail}.</p>
      <p>Esta página explica qué datos trata capybaralabs.tech. Se puede visitar entera sin cuenta y sin darnos ningún dato.</p>

      <h2>Datos técnicos</h2>
      <p>Vercel aloja la web y recibe datos técnicos de cada visita, como la dirección IP y el tipo de navegador, para entregarla y protegerla. También usamos Vercel Analytics y Speed Insights para contar visitas y medir la velocidad. No usan cookies y solo vemos cifras agrupadas.</p>

      <h2>Lo que nos escribes</h2>
      <p>Si nos mandas un correo, usamos tu dirección y lo que nos cuentas para responderte. Si haces una pregunta en la demo de HIVE, el texto se envía a nuestro servidor para buscar la respuesta. No escribas ahí datos personales.</p>

      <h2>Publicidad</h2>
      <p>Esta web no enseña anuncios. Algunos de nuestros juegos sí. La política de cada uno explica qué empresas los sirven y qué datos reciben.</p>

      <h2>Nuestros productos</h2>
      <p>Cada producto tiene su propia política. Las de los juegos: <a href={grumbo}>No despiertes a Grumbo</a>, <a href={parlor}>Parlor</a> y <Link href={lumen}>Lumen Rise</Link>.</p>

      <h2>Tus derechos</h2>
      <p>Puedes pedirnos ver, corregir o borrar los datos que tengamos sobre ti escribiendo a {mail}. También puedes reclamar ante la autoridad de protección de datos de tu país. Si algo cambia, actualizaremos esta página y su fecha.</p>

      <hr />

      <h1>Privacy</h1>
      <p><em>Last updated: December 30, 2026.</em></p>
      <p><strong>Controller:</strong> Capybara Labs LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, USA. Contact: {mail}.</p>
      <p>This page explains what data capybaralabs.tech handles. You can visit all of it without an account and without giving us any data.</p>

      <h2>Technical data</h2>
      <p>Vercel hosts the site and receives technical data from each visit, such as the IP address and browser type, to deliver and protect it. We also use Vercel Analytics and Speed Insights to count visits and measure speed. They use no cookies, and we only see grouped figures.</p>

      <h2>What you write to us</h2>
      <p>If you email us, we use your address and what you tell us to reply. If you ask a question in the HIVE demo, the text is sent to our server to find the answer. Please don&apos;t enter personal data there.</p>

      <h2>Advertising</h2>
      <p>This site shows no ads. Some of our games do. Each game&apos;s policy explains which companies serve them and what data they receive.</p>

      <h2>Our products</h2>
      <p>Each product has its own policy. For the games: <a href={grumbo}>Don&apos;t Wake Grumbo</a>, <a href={parlor}>Parlor</a> and <Link href={lumen}>Lumen Rise</Link>.</p>

      <h2>Your rights</h2>
      <p>You can ask to see, correct or delete any data we hold about you by writing to {mail}. You can also complain to your country&apos;s data protection authority. If anything changes, we will update this page and its date.</p>
    </LegalPage>
  );
}
