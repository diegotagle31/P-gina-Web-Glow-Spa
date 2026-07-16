import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "light";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-ink-900 text-cream-50 hover:bg-ink-800 border border-ink-900",
  secondary:
    "bg-blush-300 text-ink-900 hover:bg-blush-400 border border-blush-300",
  outline:
    "bg-transparent text-ink-900 border border-ink-900/30 hover:border-ink-900 hover:bg-ink-900/5",
  // Fondo blanco sólido con texto oscuro: pensado para usarse sobre fotos,
  // donde un botón transparente/translúcido perdería contraste.
  light: "bg-cream-50 text-ink-900 hover:bg-cream-100 border border-cream-50",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm tracking-wide transition-colors duration-200 font-body";

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

export function ButtonLink({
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
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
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

interface ButtonProps extends BaseProps {
  onClick?: () => void;
  type?: "button" | "submit";
}

export function Button({
  children,
  variant = "primary",
  className = "",
  icon,
  onClick,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {icon}
      {children}
    </button>
  );
}
