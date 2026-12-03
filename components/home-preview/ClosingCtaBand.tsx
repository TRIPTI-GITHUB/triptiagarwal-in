import { CtaButton } from "@/components/home-preview/CtaButton";
import { ComingSoonBadge } from "@/components/home-preview/ComingSoonBadge";
import { siteConfig } from "@/components/home-preview/siteConfig";

/**
 * ClosingCtaBand
 * Closing call-to-action band. Every real item (Explore, Collaborate)
 * links to something that already works; items with no real
 * destination yet (Subscribe, Join) render as a plain, non-clickable
 * "Coming soon" tag rather than a dead button or link.
 */
export function ClosingCtaBand() {
  const { title, description, items } = siteConfig.closingCta;

  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-3" style={{ color: "var(--hp-charcoal)" }}>
        {title}
      </h2>
      <p className="text-base md:text-lg mb-8" style={{ color: "var(--hp-charcoal-70)" }}>
        {description}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {items.map((item) =>
          item.comingSoon ? (
            <ComingSoonBadge key={item.label} label={item.label} />
          ) : (
            <CtaButton key={item.label} href={item.href} variant={item.label === "Explore" ? "secondary" : "primary"}>
              {item.label}
            </CtaButton>
          )
        )}
      </div>
    </div>
  );
}
