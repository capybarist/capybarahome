import type { Metadata } from "next";
import { LegalPage, SUPPORT_EMAIL } from "../lumen-rise/LegalPage";

export const metadata: Metadata = {
  title: "Aviso legal / Legal notice",
  description: "Quién está detrás de la web de Capybara Labs. / Who runs the Capybara Labs website.",
};

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function Legal() {
  return (
    <LegalPage>
      <h1>Aviso legal</h1>
      <p>Esta web es de Capybara Labs LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, EE. UU. Contacto: {mail}.</p>
      <h2>Contenido</h2>
      <p>Los textos, imágenes, logotipos y juegos de esta web son de Capybara Labs, salvo lo que tenga otro autor o una licencia abierta indicada en su repositorio. Las marcas de terceros que se nombran son de sus dueños.</p>
      <h2>Productos y enlaces</h2>
      <p>Esta web presenta nuestros servicios y productos. Cada producto puede tener sus propias condiciones. No controlamos las páginas de terceros a las que enlazamos.</p>

      <hr />

      <h1>Legal notice</h1>
      <p>This site belongs to Capybara Labs LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, USA. Contact: {mail}.</p>
      <h2>Content</h2>
      <p>The text, images, logos and games on this site belong to Capybara Labs, except where another author or an open licence is stated in the repository. Third-party trademarks mentioned belong to their owners.</p>
      <h2>Products and links</h2>
      <p>This site presents our services and products. Each product may have its own terms. We don&apos;t control the third-party pages we link to.</p>
    </LegalPage>
  );
}
