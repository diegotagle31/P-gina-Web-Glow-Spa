"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/components/layout/nav-links";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { MercuryButtonLink } from "./MercuryButton";

// Mismo patrón que src/components/layout/Header.tsx (scroll listener +
// fondo transparente -> sólido), pero transparente sobre el hero y con
// blur al hacer scroll, como pide el componente "Transparent Top
// Navigation Bar" de Mercury.
export function MercuryNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-mercury-onyx/80 backdrop-blur-[20px]"
          : "bg-transparent backdrop-blur-0"
      }`}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-5 md:px-10">
        <Link href="/mercury" className="flex shrink-0 items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="#ededf3" strokeWidth="1.5" fill="none" />
            <circle cx="12" cy="12" r="5.5" stroke="#ededf3" strokeWidth="1.5" fill="none" />
          </svg>
          <span className="font-arcadiaDisplay text-[18px] font-[480] text-mercury-ivory">
            Glow
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href === "/" ? "/mercury" : link.href}
              className="rounded-mercury-nav px-5 py-2 font-arcadia text-[16px] font-normal text-mercury-ivory transition-colors hover:bg-mercury-ivory/10"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <MercuryButtonLink href={getWhatsAppLink()} external variant="primary">
            Agendar cita
          </MercuryButtonLink>
        </div>

        <button
          type="button"
          className="text-mercury-ivory md:hidden"
          aria-label={isMobileOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsMobileOpen((open) => !open)}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileOpen && (
        <div className="border-t border-mercury-ivory/10 bg-mercury-onyx px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href === "/" ? "/mercury" : link.href}
                onClick={() => setIsMobileOpen(false)}
                className="rounded-mercury-nav px-4 py-3 font-arcadia text-[16px] text-mercury-ivory hover:bg-mercury-ivory/10"
              >
                {link.label}
              </Link>
            ))}
            <MercuryButtonLink
              href={getWhatsAppLink()}
              external
              variant="primary"
              className="mt-2 w-full"
            >
              Agendar cita
            </MercuryButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}
