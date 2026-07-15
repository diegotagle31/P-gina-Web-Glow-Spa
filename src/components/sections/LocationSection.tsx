import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { business, branches } from "@/data/business";

export function LocationSection() {
  const flagship = branches[0];

  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Ubicación"
          title="Nuestras sucursales en CDMX"
          description="Cuatro espacios pensados para recibirte cerca de ti."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map((branch) => (
            <div
              key={branch.slug}
              className="flex flex-col gap-3 rounded-xl2 bg-cream-100/60 p-6"
            >
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-600" />
                <p className="font-display text-lg text-ink-900">{branch.name}</p>
              </div>
              <p className="text-sm text-ink-600 font-body">{branch.street}</p>
              <ButtonLink
                href={branch.googleMapsUrl}
                external
                variant="outline"
                className="mt-auto w-fit"
              >
                Cómo llegar
              </ButtonLink>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-3">
              <Clock size={20} className="mt-0.5 shrink-0 text-gold-600" />
              <div className="flex flex-col gap-1">
                {business.hours.map((h) => (
                  <p key={h.day} className="text-sm text-ink-600 font-body">
                    <span className="text-ink-900">{h.label}:</span> {h.hours}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={20} className="mt-0.5 shrink-0 text-gold-600" />
              <a href={`tel:${business.phoneE164}`} className="text-sm text-ink-600 font-body">
                {business.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={20} className="mt-0.5 shrink-0 text-gold-600" />
              <a href={`mailto:${business.email}`} className="text-sm text-ink-600 font-body">
                {business.email}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl2 shadow-soft">
            <iframe
              src={flagship.googleMapsEmbedUrl}
              title={`Mapa de ubicación de ${business.name} ${flagship.name}`}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 300 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
