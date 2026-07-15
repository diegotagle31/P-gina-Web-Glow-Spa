import { FadeIn } from "./FadeIn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <FadeIn className={`flex flex-col gap-4 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span className="text-xs uppercase tracking-[0.2em] text-gold-500 font-body">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl text-ink-900 leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-ink-600 text-base md:text-lg leading-relaxed font-body">
          {description}
        </p>
      )}
    </FadeIn>
  );
}
