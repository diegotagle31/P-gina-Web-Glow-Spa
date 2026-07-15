import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { MercuryButtonLink } from "./MercuryButton";

// "Full-Bleed Hero Section" de Mercury: 100vw x ~100vh, foto atmosférica de
// fondo + overlay oscuro, headline centrado max-w ~640px. Reutiliza el mismo
// placeholder de imagen que el Hero original (src/components/sections/Hero.tsx);
// sustitúyelo por una fotografía real cuando esté disponible.
export function MercuryHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-mercury-onyx">
      <Image
        src="/images/hero-glow-spa.svg"
        alt="Ambiente del spa — imagen temporal de portada"
        fill
        priority
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-mercury-onyx via-mercury-onyx/70 to-mercury-onyx/50" />

      <div className="relative z-10 mx-auto flex w-full max-w-[640px] flex-col items-center gap-6 px-6 text-center">
        <FadeIn className="flex flex-col items-center gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-mercury-nav border border-mercury-ivory/30 px-4 py-1.5 font-arcadia text-xs uppercase tracking-[0.12em] text-mercury-ivory/90">
            Condesa, Ciudad de México
          </span>

          <h1 className="font-arcadiaDisplay text-[42px] font-[480] leading-[1.1] text-mercury-ivory md:text-[65px]">
            Tu momento. Tu piel. Tu Glow.
          </h1>

          <p className="max-w-xl font-arcadia text-[18px] font-[480] leading-[1.35] text-mercury-ash">
            Tratamientos faciales, corporales y experiencias de bienestar
            diseñadas para ayudarte a sentirte y verte increíble.
          </p>

          <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row">
            <MercuryButtonLink href={getWhatsAppLink()} external variant="primary">
              Agendar por WhatsApp
            </MercuryButtonLink>
            <MercuryButtonLink href="/tratamientos" variant="ghost">
              Conocer tratamientos
            </MercuryButtonLink>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
