import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { LegalNotice } from "@/components/sections/LegalNotice";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Términos y condiciones | Glow Spa CDMX",
  description: "Términos y condiciones de uso del sitio y servicios de Glow Spa.",
  path: "/terminos-y-condiciones",
});

export default function TerminosYCondicionesPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Términos y condiciones" />
      <section className="py-16 md:py-20">
        <Container className="max-w-3xl">
          <LegalNotice />

          <article className="flex flex-col gap-8 text-ink-700 font-body leading-relaxed">
            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                1. Uso del sitio
              </h2>
              <p>
                Al acceder y utilizar este sitio web, aceptas los presentes
                términos y condiciones. Si no estás de acuerdo, te pedimos
                no continuar con la navegación.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                2. Información sobre tratamientos
              </h2>
              <p>
                La información publicada sobre tratamientos, beneficios y
                duración es de carácter informativo y general. No
                constituye un diagnóstico médico ni garantiza resultados
                específicos, ya que estos pueden variar según cada persona.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                3. Limitación de responsabilidad
              </h2>
              <p>
                {business.name} no se hace responsable por el uso indebido
                de la información publicada en este sitio, ni por
                decisiones tomadas exclusivamente con base en su contenido
                sin haber recibido una valoración previa por parte de
                nuestro equipo.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                4. Propiedad intelectual
              </h2>
              <p>
                Los textos, imágenes, logotipos y demás contenidos de este
                sitio son propiedad de {business.name} o de sus respectivos
                titulares, y no pueden reproducirse sin autorización.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                5. Reservaciones
              </h2>
              <p>
                Las citas se agendan por WhatsApp o mediante el formulario
                de contacto y están sujetas a disponibilidad. Nos
                reservamos el derecho de confirmar o reprogramar una cita
                según la disponibilidad del spa.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                6. Pagos
              </h2>
              <p>
                Las formas de pago aceptadas se informan directamente en el
                spa o al momento de agendar. Este sitio no procesa pagos en
                línea.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                7. Cambios
              </h2>
              <p>
                Podemos actualizar estos términos y condiciones en cualquier
                momento. Los cambios entrarán en vigor desde su publicación
                en esta página.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                8. Legislación aplicable
              </h2>
              <p>
                Estos términos se rigen por las leyes aplicables en la
                Ciudad de México y en los Estados Unidos Mexicanos.
              </p>
            </section>
          </article>
        </Container>
      </section>
    </>
  );
}
