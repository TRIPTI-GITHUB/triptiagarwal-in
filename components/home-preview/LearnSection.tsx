import Image from "next/image";
import { SectionHeading } from "@/components/home-preview/SectionHeading";
import { CtaButton } from "@/components/home-preview/CtaButton";
import { siteConfig } from "@/components/home-preview/siteConfig";
import { featuredInstitutions } from "@/data/milestones";
import type { Milestone } from "@/types/milestone";

interface LearnSectionProps {
  workshopMilestones: Milestone[];
}

/**
 * LearnSection
 * "Learn" pillar — Academy & School Programmes, written to appeal to
 * both kids and parents. No dedicated academy page exists yet, so the
 * real workshop history and reached institutions (data/milestones.ts)
 * stand in for it, with an honest note and a link to the real
 * /journey page.
 */
export function LearnSection({ workshopMilestones }: LearnSectionProps) {
  const copy = siteConfig.sections.learn;

  return (
    <>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start mb-8">
        {copy.image && (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm order-1 md:order-1">
            <Image
              src={copy.image.src}
              alt={copy.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        )}

        <div className="order-2 md:order-2">
          {featuredInstitutions.length > 0 && (
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--hp-sage-text)" }}>
                Institutions Reached
              </p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm" style={{ color: "var(--hp-charcoal-70)" }}>
                {featuredInstitutions.map((institution) => (
                  <li key={institution}>{institution}</li>
                ))}
              </ul>
            </div>
          )}

          {workshopMilestones.length > 0 ? (
            <ul className="space-y-4">
              {workshopMilestones.map((milestone) => (
                <li key={milestone.id} className="border-l-2 pl-4" style={{ borderColor: "var(--hp-sage)" }}>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--hp-gold-text)" }}>
                    {milestone.dateLabel}
                  </p>
                  <h3 className="font-heading font-semibold text-base mb-1" style={{ color: "var(--hp-charcoal)" }}>
                    {milestone.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--hp-charcoal-70)" }}>
                    {milestone.shortDescription}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "var(--hp-charcoal-70)" }}>Workshop details are being added — check back soon.</p>
          )}
        </div>
      </div>

      {copy.note && (
        <p className="text-sm italic mb-6" style={{ color: "var(--hp-charcoal-50)" }}>
          {copy.note}
        </p>
      )}

      <CtaButton href={copy.link.href}>{copy.link.label}</CtaButton>
    </>
  );
}
