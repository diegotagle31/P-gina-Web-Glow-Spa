"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { navLinks } from "./nav-links";
import { MobileMenu } from "./MobileMenu";
import { ButtonLink } from "@/components/ui/Button";
import { getWhatsAppLink } from "@/lib/whatsapp";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-cream-50/80 backdrop-blur-md shadow-soft"
          : "bg-cream-50/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 md:px-10">
        {/* Logotipo real de Glow Spa (vectorial, ícono + wordmark apilados) */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo-glow-spa.svg"
            alt="Glow Spa"
            width={89}
            height={128}
            className="h-12 w-auto md:h-14"
            priority
            unoptimized
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm tracking-wide text-ink-800 hover:text-gold-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href={getWhatsAppLink()} external variant="primary">
            Agendar cita
          </ButtonLink>
        </div>

        <button
          type="button"
          className="md:hidden text-ink-900"
          aria-label="Abrir menú"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={26} />
        </button>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}
