import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { TreatmentsExplorer } from "@/components/sections/TreatmentsExplorer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tratamientos | Glow Spa CDMX",
  description:
    "Explora los tratamientos faciales, corporales, de glúteos, depilación láser, masajes y bienestar disponibles en Glow Spa, en Condesa, Polanco, Nápoles y Mixcoac.",
  path: "/tratamientos",
});

export default function TratamientosPage() {
  return (
    <>
      <PageHero
        eyebrow="Catálogo"
        title="Tratamientos"
        description="Filtra por categoría para encontrar la experiencia ideal para ti. Ninguno de estos tratamientos garantiza resultados médicos: cada protocolo se adapta a cada persona."
      />
      <Suspense fallback={null}>
        <TreatmentsExplorer />
      </Suspense>
    </>
  );
}
