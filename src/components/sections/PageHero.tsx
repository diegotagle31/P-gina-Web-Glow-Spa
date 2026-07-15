import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-cream-100/60 py-16 md:py-20">
      <Container className="flex flex-col items-center gap-4 text-center">
        {eyebrow && (
          <span className="text-xs uppercase tracking-[0.2em] text-gold-500 font-body">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-3xl leading-tight text-ink-900 md:text-5xl max-w-2xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-xl text-base leading-relaxed text-ink-600 font-body">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
