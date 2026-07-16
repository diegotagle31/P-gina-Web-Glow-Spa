"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  treatmentCategories,
  treatments,
  type TreatmentCategorySlug,
} from "@/data/treatments";
import { getWhatsAppTreatmentLink } from "@/lib/whatsapp";

type FilterValue = TreatmentCategorySlug | "todos";

export function TreatmentsExplorer() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("categoria") as FilterValue | null;

  const [activeFilter, setActiveFilter] = useState<FilterValue>(
    initialCategory && treatmentCategories.some((c) => c.slug === initialCategory)
      ? initialCategory
      : "todos"
  );

  const filteredTreatments = useMemo(() => {
    if (activeFilter === "todos") return treatments;
    return treatments.filter((t) => t.categorySlug === activeFilter);
  }, [activeFilter]);

  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveFilter("todos")}
            className={`rounded-full border px-5 py-2 text-sm font-body transition-colors ${
              activeFilter === "todos"
                ? "border-ink-900 bg-ink-900 text-cream-50"
                : "border-ink-900/20 text-ink-700 hover:border-ink-900"
            }`}
          >
            Todos
          </button>
          {treatmentCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setActiveFilter(category.slug)}
              className={`rounded-full border px-5 py-2 text-sm font-body transition-colors ${
                activeFilter === category.slug
                  ? "border-ink-900 bg-ink-900 text-cream-50"
                  : "border-ink-900/20 text-ink-700 hover:border-ink-900"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTreatments.map((treatment) => (
            <div
              key={treatment.slug}
              className="flex flex-col overflow-hidden rounded-xl2 bg-cream-50 shadow-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={treatment.image}
                  alt={treatment.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg text-ink-900">
                    {treatment.name}
                  </h3>
                  <span className="shrink-0 text-xs uppercase tracking-wide text-ink-400">
                    {treatment.duration}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-ink-600 font-body">
                  {treatment.description}
                </p>

                <ul className="flex flex-col gap-1">
                  {treatment.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="text-xs text-ink-600 font-body before:mr-2 before:content-['—']"
                    >
                      {benefit}
                    </li>
                  ))}
                </ul>

                {treatment.requiresConsultation && (
                  <p className="text-xs text-gold-600 font-body">
                    Se recomienda valoración previa.
                  </p>
                )}

                <ButtonLink
                  href={getWhatsAppTreatmentLink(treatment.name)}
                  external
                  variant="outline"
                  className="mt-2 w-fit"
                >
                  Solicitar información por WhatsApp
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>

        {filteredTreatments.length === 0 && (
          <p className="mt-12 text-center text-ink-600 font-body">
            No hay tratamientos en esta categoría todavía.
          </p>
        )}

        <p className="mt-12 text-xs text-ink-600/70 text-center font-body">
          Las imágenes de esta página son ilustrativas (generadas digitalmente
          a partir de nuestro espacio real) y no representan pacientes ni
          resultados reales.
        </p>
      </Container>
    </section>
  );
}
