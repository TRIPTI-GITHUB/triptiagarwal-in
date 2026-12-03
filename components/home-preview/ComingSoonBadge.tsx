interface ComingSoonBadgeProps {
  label: string;
}

/**
 * ComingSoonBadge
 * Small inline tag for a closing-CTA item (or similar) that has no
 * real destination yet - rendered as plain text, never a clickable
 * element, so it can never read as a dead button or broken link.
 */
export function ComingSoonBadge({ label }: ComingSoonBadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-dashed cursor-default select-none"
      style={{ color: "var(--hp-charcoal-50)", borderColor: "var(--hp-border)" }}
      aria-disabled="true"
    >
      {label}
      <span className="text-xs uppercase tracking-widest" style={{ color: "var(--hp-charcoal-50)" }}>
        Coming soon
      </span>
    </span>
  );
}
