import Link from "next/link";
import type { ReactNode } from "react";

interface CtaButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

const base =
  "inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium tracking-wide transition-opacity duration-200 hover:opacity-85";

/**
 * CtaButton
 * Shared call-to-action pill for /home-preview, styled with the
 * page's own scoped tokens rather than the site-wide Button component
 * (which uses the global brand-teal/brand-gold palette). Renders a
 * plain anchor for an in-page "#id" scroll target, and next/link for
 * a real route - both are always real, working destinations.
 */
export function CtaButton({ href, children, variant = "primary", className = "" }: CtaButtonProps) {
  const style =
    variant === "primary"
      ? { backgroundColor: "var(--hp-charcoal)", color: "var(--hp-white)" }
      : { backgroundColor: "transparent", color: "var(--hp-charcoal)", border: "1px solid var(--hp-gold)" };

  if (href.startsWith("#")) {
    return (
      <a href={href} className={`${base} ${className}`} style={style}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${className}`} style={style}>
      {children}
    </Link>
  );
}
