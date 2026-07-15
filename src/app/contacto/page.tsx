import type { Metadata } from "next";
import { Instagram, Facebook, Clock, Mail, Phone, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { business, branches } from "@/data/business";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contacto | Glow Spa CDMX",
  description:
    "Escríbenos por WhatsApp o completa el formulario para agendar tu cita en cualquiera de las sucursales de Glow Spa: Condesa, Polanco, Nápoles y Mixcoac.",
  path: "/contacto",
});

export default function ContactoPage() {
  const flagship = branches[0];

  return (
    <>
      <PageHero
        eyebrow="Hablemos"
        title="Contacto"
        description="Escríbenos por WhatsApp o completa el formulario y te responderemos lo antes posible."
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-xl2 bg-cream-50 p-6 shadow-soft md:p-8">
              <ContactForm />
            </div>

            <div className="flex flex-col gap-8">
              <ButtonLink href={getWhatsAppLink()} external variant="primary" className="w-fit">
                Escríbenos por WhatsApp
              </ButtonLink>

              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-3">
                  {branches.map((branch) => (
                    <div key={branch.slug} className="flex items-start gap-3">
                      <MapPin size={18} className="mt-0.5 shrink-0 text-gold-600" />
                      <p className="text-sm text-ink-600 font-body">
                        <span className="text-ink-900">{branch.name}:</span>{" "}
                        {branch.street}
                      </p>
                    </div>
                  ))}
                </div>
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
                <div className="flex items-center gap-3">
                  <Phone size={20} className="shrink-0 text-gold-600" />
                  <a href={`tel:${business.phoneE164}`} className="text-sm text-ink-600 font-body">
                    {business.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={20} className="shrink-0 text-gold-600" />
                  <a href={`mailto:${business.email}`} className="text-sm text-ink-600 font-body">
                    {business.email}
                  </a>
                </div>
                <div className="flex items-center gap-4 pt-1">
                  <a
                    href={business.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram de Glow Spa"
                    className="text-ink-700 hover:text-gold-600 transition-colors"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href={business.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook de Glow Spa"
                    className="text-ink-700 hover:text-gold-600 transition-colors"
                  >
                    <Facebook size={20} />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl2 shadow-soft">
                <iframe
                  src={flagship.googleMapsEmbedUrl}
                  title={`Mapa de ubicación de ${business.name} ${flagship.name}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 280 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
