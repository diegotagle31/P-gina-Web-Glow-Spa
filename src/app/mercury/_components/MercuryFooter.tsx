import Link from "next/link";
import { Instagram, Facebook, MapPin, Mail, Phone } from "lucide-react";
import { business } from "@/data/business";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { navLinks } from "@/components/layout/nav-links";

// "Disclaimer Banner" + "Section Container" de Mercury: mismo layout de
// 4 columnas que src/components/layout/Footer.tsx, restilizado en Onyx/Ivory
// con una franja final de texto legal de bajo peso visual.
export function MercuryFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-mercury-onyx">
      <div className="mx-auto grid max-w-content gap-12 px-6 py-16 md:grid-cols-4 md:px-10">
        <div className="flex flex-col gap-4 md:col-span-2">
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" stroke="#ededf3" strokeWidth="1.5" fill="none" />
              <circle cx="12" cy="12" r="5.5" stroke="#ededf3" strokeWidth="1.5" fill="none" />
            </svg>
            <span className="font-arcadiaDisplay text-[18px] font-[480] text-mercury-ivory">
              Glow
            </span>
          </div>
          <p className="max-w-sm font-arcadia text-sm leading-relaxed text-mercury-ash">
            {business.shortDescription}
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a
              href={business.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Glow Spa"
              className="text-mercury-ivory/80 transition-colors hover:text-mercury-ivory"
            >
              <Instagram size={20} />
            </a>
            <a
              href={business.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Glow Spa"
              className="text-mercury-ivory/80 transition-colors hover:text-mercury-ivory"
            >
              <Facebook size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="mb-2 font-arcadia text-xs uppercase tracking-[0.12em] text-mercury-ash">
            Navegación
          </span>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href === "/" ? "/mercury" : link.href}
              className="font-arcadia text-sm text-mercury-ivory/80 transition-colors hover:text-mercury-ivory"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="mb-2 font-arcadia text-xs uppercase tracking-[0.12em] text-mercury-ash">
            Contacto
          </span>
          <a
            href={business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2 font-arcadia text-sm text-mercury-ivory/80 transition-colors hover:text-mercury-ivory"
          >
            <MapPin size={16} className="mt-0.5 shrink-0" />
            <span>
              {business.address.neighborhood}, {business.address.city}
            </span>
          </a>
          <a
            href={`tel:${business.phoneE164}`}
            className="flex items-center gap-2 font-arcadia text-sm text-mercury-ivory/80 transition-colors hover:text-mercury-ivory"
          >
            <Phone size={16} />
            {business.phoneDisplay}
          </a>
          <a
            href={`mailto:${business.email}`}
            className="flex items-center gap-2 font-arcadia text-sm text-mercury-ivory/80 transition-colors hover:text-mercury-ivory"
          >
            <Mail size={16} />
            {business.email}
          </a>
        </div>
      </div>

      <div className="border-t border-mercury-ivory/10">
        <div className="mx-auto max-w-content px-6 py-6 md:px-10">
          <p className="font-arcadia text-[12px] font-[480] leading-relaxed tracking-[0.01em] text-mercury-ash">
            © {year} {business.name}. Página de demostración del estilo
            visual Mercury — contenido y datos de contacto son de muestra y
            no deben usarse para agendar citas reales.
          </p>
        </div>
      </div>
    </footer>
  );
}
