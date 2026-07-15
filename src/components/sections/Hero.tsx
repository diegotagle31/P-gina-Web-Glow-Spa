import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { branches } from "@/data/business";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-ink-900">
      {/*
        Foto real del espacio Glow Spa (recepción). Ver README para dónde
        colocar el archivo. Para usar un video en su lugar, sustituye este
        <Image> por un <video autoPlay muted loop playsInline> apuntando a
        /public/videos/hero-glow-spa.mp4 y mantén el overlay oscuro.
      */}
      <Image
        src="/images/hero-glow-spa.jpg"
        alt="Recepción de Glow Spa"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/50 to-ink-900/40" />

      <Container className="relative z-10">
        <FadeIn className="flex max-w-2xl flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cream-50/30 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-cream-50/90">
            <Sparkles size={14} />
            {branches.map((b) => b.name).join(" · ")} — CDMX
          </span>

          <h1 className="font-display text-4xl leading-tight text-cream-50 md:text-6xl">
            Tu momento. Tu piel. Tu Glow.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-cream-50/85 md:text-lg font-body">
            Tratamientos faciales, corporales y experiencias de bienestar
            diseñadas para ayudarte a sentirte y verte increíble.
          </p>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <ButtonLink href={getWhatsAppLink()} external variant="secondary">
              Agendar por WhatsApp
            </ButtonLink>
            <ButtonLink
              href="/tratamientos"
              variant="outline"
              className="border-cream-50/40 text-cream-50 hover:bg-cream-50/10 hover:border-cream-50"
            >
              Conocer tratamientos
            </ButtonLink>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
