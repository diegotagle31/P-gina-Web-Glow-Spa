import { ReactNode } from "react";

// Superficie "Graphite Card": #1e1e2a, radio 12px, padding 32px, sin sombra —
// la separación con el canvas #171721 viene solo del contraste de valor.
export function MercuryCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-mercury-card bg-mercury-graphite p-8 ${className}`}>
      {children}
    </div>
  );
}
