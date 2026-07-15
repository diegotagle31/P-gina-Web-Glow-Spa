import { FadeIn } from "@/components/ui/FadeIn";

interface MercurySectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

// Mismo patrón que src/components/ui/SectionHeading.tsx, reescrito con la
// escala tipográfica y los colores de Mercury (Ivory / Ash sobre Onyx).
export function MercurySectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: MercurySectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <FadeIn className={`flex flex-col gap-4 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span className="font-arcadia text-xs uppercase tracking-[0.12em] text-mercury-ash">
          {eyebrow}
        </span>
      )}
      <h2 className="font-arcadiaDisplay text-[32px] font-[480] leading-[1.15] tracking-[0.48px] text-mercury-ivory">
        {title}
      </h2>
      {description && (
        <p className="font-arcadia text-base leading-relaxed text-mercury-ash md:text-lg">
          {description}
        </p>
      )}
    </FadeIn>
  );
}
