import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { LegalNotice } from "@/components/sections/LegalNotice";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Aviso de privacidad | Glow Spa CDMX",
  description: "Aviso de privacidad de Glow Spa.",
  path: "/aviso-de-privacidad",
});

export default function AvisoDePrivacidadPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Aviso de privacidad" />
      <section className="py-16 md:py-20">
        <Container className="max-w-3xl">
          <LegalNotice />

          <article className="flex flex-col gap-8 text-ink-700 font-body leading-relaxed">
            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                1. Identidad del responsable
              </h2>
              <p>
                {business.legalName}, con domicilio en{" "}
                {business.address.street}, {business.address.neighborhood},{" "}
                {business.address.city}, es responsable del tratamiento de
                los datos personales que nos proporciones (en adelante,
                &ldquo;Glow Spa&rdquo; o &ldquo;el Responsable&rdquo;).
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                2. Datos personales que recabamos
              </h2>
              <p>
                Podemos recabar datos de identificación y contacto, tales
                como nombre, teléfono, correo electrónico y, en su caso,
                información relacionada con el servicio de tu interés,
                proporcionada a través de nuestro formulario de contacto,
                WhatsApp o redes sociales.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                3. Finalidades del tratamiento
              </h2>
              <p>
                Utilizamos tus datos para: (a) responder tus solicitudes de
                información, (b) agendar y confirmar citas, (c) dar
                seguimiento a tu experiencia en Glow Spa, y (d), previo tu
                consentimiento, enviarte comunicaciones sobre promociones o
                novedades.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                4. Transferencia de datos
              </h2>
              <p>
                No transferimos tus datos personales a terceros, salvo que
                sea necesario para cumplir con una obligación legal o que
                cuentes con tu consentimiento expreso.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                5. Derechos ARCO
              </h2>
              <p>
                Tienes derecho a acceder, rectificar y cancelar tus datos
                personales, así como a oponerte al tratamiento de los
                mismos, o a revocar el consentimiento que nos hayas
                otorgado. Para ejercer estos derechos, contáctanos a través
                de los medios señalados a continuación.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                6. Medios de contacto
              </h2>
              <p>
                Correo: {business.email} · Teléfono: {business.phoneDisplay}
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                7. Uso de cookies
              </h2>
              <p>
                Este sitio utiliza cookies propias y, en su caso, de
                terceros (como herramientas de analítica y publicidad) para
                mejorar tu experiencia de navegación. Puedes aceptar o
                rechazar las cookies no esenciales desde el aviso que
                aparece en el sitio.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                8. Cambios al aviso de privacidad
              </h2>
              <p>
                Podemos actualizar este aviso de privacidad periódicamente.
                Cualquier cambio será publicado en esta misma página.
              </p>
            </section>
          </article>
        </Container>
      </section>
    </>
  );
}
