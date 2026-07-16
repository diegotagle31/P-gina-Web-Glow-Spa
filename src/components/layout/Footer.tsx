import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, MapPin, Mail, Phone } from "lucide-react";
import { business, branches } from "@/data/business";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { navLinks } from "./nav-links";

const legalLinks = [
  { href: "/aviso-de-privacidad", label: "Aviso de privacidad" },
  { href: "/terminos-y-condiciones", label: "Términos y condiciones" },
  { href: "/politica-de-cancelaciones", label: "Política de cancelaciones" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-900 text-cream-100">
      <div className="mx-auto max-w-content px-6 md:px-10 py-16 grid gap-12 md:grid-cols-4">
        <div className="flex flex-col gap-4 md:col-span-2">
          {/* El logotipo real es dorado sobre transparente: se ve bien tanto en fondos claros como oscuros. */}
          <Image
            src="/images/logo-glow-spa.svg"
            alt="Glow Spa"
            width={89}
            height={128}
            className="h-14 w-auto"
            unoptimized
          />
          <p className="text-sm text-cream-100/70 leading-relaxed max-w-sm font-body">
            {business.shortDescription}
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a
              href={business.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Glow Spa"
              className="text-cream-100/80 hover:text-gold-400 transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href={business.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Glow Spa"
              className="text-cream-100/80 hover:text-gold-400 transition-colors"
            >
              <Facebook size={20} />
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp de Glow Spa"
              className="text-cream-100/80 hover:text-gold-400 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a13.14 13.14 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12.04 2c-5.523 0-10 4.477-10 10 0 1.766.462 3.422 1.27 4.86L2 22l5.29-1.288A9.955 9.955 0 0 0 12.04 22c5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.18a8.14 8.14 0 0 1-4.15-1.135l-.298-.177-3.14.765.84-3.06-.194-.314A8.14 8.14 0 0 1 3.86 12c0-4.514 3.665-8.18 8.18-8.18 4.514 0 8.18 3.666 8.18 8.18 0 4.514-3.666 8.18-8.18 8.18z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400/90 mb-2">
            Navegación
          </span>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-cream-100/80 hover:text-cream-50 transition-colors font-body"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400/90 mb-2">
            Contacto
          </span>
          <Link
            href="/contacto"
            className="flex items-start gap-2 text-sm text-cream-100/80 hover:text-cream-50 transition-colors font-body"
          >
            <MapPin size={16} className="shrink-0 mt-0.5" />
            <span>
              {branches.map((b) => b.name).join(" · ")} — {business.address.city}
            </span>
          </Link>
          <a
            href={`tel:${business.phoneE164}`}
            className="flex items-center gap-2 text-sm text-cream-100/80 hover:text-cream-50 transition-colors font-body"
          >
            <Phone size={16} />
            {business.phoneDisplay}
          </a>
          <a
            href={`mailto:${business.email}`}
            className="flex items-center gap-2 text-sm text-cream-100/80 hover:text-cream-50 transition-colors font-body"
          >
            <Mail size={16} />
            {business.email}
          </a>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="mx-auto max-w-content px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream-100/60 font-body">
          <p>© {year} {business.name}. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-cream-50 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
