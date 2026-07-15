import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
}

// Mismo patrón que src/components/ui/Button.tsx (variantClasses + baseClasses),
// pero con los tokens del sistema Mercury: pill 32px, cobalto como único color
// cromático, ghost en Ivory sobre fondo transparente.
const variantClasses: Record<Variant, string> = {
  primary: "bg-mercury-cobalt text-white hover:bg-mercury-cobalt/90",
  ghost:
    "bg-transparent text-mercury-ivory border border-mercury-ivory hover:bg-mercury-ivory/10",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-mercury-pill px-5 py-3 font-arcadia text-[16px] font-normal transition-colors duration-200";

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

export function MercuryButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  icon,
  external = false,
}: LinkButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {icon}
      {children}
    </Link>
  );
}
