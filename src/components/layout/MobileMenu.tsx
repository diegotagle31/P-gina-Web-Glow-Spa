"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { navLinks } from "./nav-links";
import { ButtonLink } from "@/components/ui/Button";
import { getWhatsAppLink } from "@/lib/whatsapp";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [mounted, setMounted] = useState(false);

  // El header usa backdrop-blur, lo que crea un "containing block" para
  // elementos con position:fixed dentro de él. Por eso el menú se monta
  // con un portal directo a document.body: así cubre toda la pantalla
  // en vez de quedar atrapado dentro de los límites del header.
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <div className="absolute inset-0 bg-ink-900/40" onClick={onClose} />
      <div
        className={`absolute right-0 top-0 flex h-full w-[80%] max-w-sm flex-col gap-8 bg-cream-50 px-8 py-8 shadow-soft transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Image
            src="/images/logo-glow-spa.svg"
            alt="Glow Spa"
            width={89}
            height={128}
            className="h-12 w-auto"
            unoptimized
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="text-ink-900"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="font-display text-2xl text-ink-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <ButtonLink
          href={getWhatsAppLink()}
          external
          variant="primary"
          className="mt-auto w-full"
        >
          Agendar cita
        </ButtonLink>
      </div>
    </div>,
    document.body
  );
}
