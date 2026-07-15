import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { LegalNotice } from "@/components/sections/LegalNotice";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Política de cancelaciones | Glow Spa CDMX",
  description: "Política de cancelaciones y reprogramación de citas en Glow Spa.",
  path: "/politica-de-cancelaciones",
});

export default function PoliticaDeCancelacionesPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Política de cancelaciones" />
      <section className="py-16 md:py-20">
        <Container className="max-w-3xl">
          <LegalNotice />

          <article className="flex flex-col gap-8 text-ink-700 font-body leading-relaxed">
            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                1. Anticipación mínima para cancelar o reagendar
              </h2>
              <p>
                Te pedimos avisar con al menos 24 horas de anticipación si
                necesitas cancelar o reprogramar tu cita, para poder ofrecer
                ese horario a otra persona.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                2. Tolerancia de llegada
              </h2>
              <p>
                Contamos con una tolerancia de 10 a 15 minutos sobre el
                horario agendado. Pasado ese tiempo, es posible que sea
                necesario reprogramar tu sesión según la disponibilidad del
                día.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                3. Anticipos
              </h2>
              <p>
                Para ciertos tratamientos podemos solicitar un anticipo al
                momento de agendar. Te informaremos de esto antes de
                confirmar tu cita.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                4. Inasistencias
              </h2>
              <p>
                Si no te presentas a tu cita sin previo aviso, es posible
                que se solicite un anticipo para futuras reservaciones.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                5. Promociones
              </h2>
              <p>
                Las promociones vigentes pueden tener condiciones
                particulares de cancelación, las cuales se informarán junto
                con los detalles de la promoción.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-ink-900 mb-2">
                6. Casos excepcionales
              </h2>
              <p>
                En situaciones de fuerza mayor o emergencias, contáctanos
                directamente por WhatsApp para buscar la mejor solución
                posible para tu caso.
              </p>
            </section>
          </article>
        </Container>
      </section>
    </>
  );
}
