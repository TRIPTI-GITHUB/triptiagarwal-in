import { SectionHeading } from "@/components/home-preview/SectionHeading";
import { CtaButton } from "@/components/home-preview/CtaButton";
import { siteConfig } from "@/components/home-preview/siteConfig";
import { mediaFeatures } from "@/data/milestones";
import type { Milestone } from "@/types/milestone";

interface CommunitySectionProps {
  communityMilestones: Milestone[];
}

/**
 * CommunitySection
 * "Community" pillar — Events & Collectors. Real community-category
 * milestones (society memberships, meetups, Postcrossing activity) and
 * real national-media coverage from data/milestones.ts - no invented
 * events. No dedicated events calendar exists yet, so a short,
 * honest note points to the real /journey page instead.
 */
export function CommunitySection({ communityMilestones }: CommunitySectionProps) {
  const copy = siteConfig.sections.community;

  return (
    <>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      {communityMilestones.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {communityMilestones.map((milestone) => (
            <div
              key={milestone.id}
              className="rounded-sm border p-6"
              style={{ backgroundColor: "var(--hp-white)", borderColor: "var(--hp-border)" }}
            >
              <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--hp-gold-text)" }}>
                {milestone.dateLabel}
              </p>
              <h3 className="font-heading font-semibold mb-2" style={{ color: "var(--hp-charcoal)" }}>
                {milestone.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--hp-charcoal-70)" }}>
                {milestone.shortDescription}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mb-10" style={{ color: "var(--hp-charcoal-70)" }}>
          Community milestones are being added — check back soon.
        </p>
      )}

      {mediaFeatures.length > 0 && (
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--hp-sage-text)" }}>
            Featured in National Media
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium" style={{ color: "var(--hp-charcoal-70)" }}>
            {mediaFeatures.map((outlet) => (
              <li key={outlet}>{outlet}</li>
            ))}
          </ul>
        </div>
      )}

      {copy.note && (
        <p className="text-sm italic mb-6" style={{ color: "var(--hp-charcoal-50)" }}>
          {copy.note}
        </p>
      )}

      <CtaButton href={copy.link.href}>{copy.link.label}</CtaButton>
    </>
  );
}
