interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

/**
 * SectionHeading
 * Shared eyebrow/title/description header used by each homepage
 * section. Renders the title as an <h2> - the page's single <h1> is
 * the Hero heading, so every section stays one level below it.
 */
export function SectionHeading({ eyebrow, title, description, className = "" }: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl mb-8 md:mb-10 ${className}`}>
      <p className="text-xs uppercase tracking-[0.25em] font-medium mb-3" style={{ color: "var(--hp-gold-text)" }}>
        {eyebrow}
      </p>
      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4" style={{ color: "var(--hp-charcoal)" }}>
        {title}
      </h2>
      {description && (
        <p className="text-base md:text-lg leading-relaxed" style={{ color: "var(--hp-charcoal-70)" }}>
          {description}
        </p>
      )}
    </div>
  );
}
