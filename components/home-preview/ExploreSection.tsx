import { SectionHeading } from "@/components/home-preview/SectionHeading";
import { CtaButton } from "@/components/home-preview/CtaButton";
import { ExhibitTile } from "@/components/home-preview/ExhibitTile";
import { siteConfig } from "@/components/home-preview/siteConfig";
import type { Exhibit } from "@/lib/supabase/database.types";

interface ExploreSectionProps {
  exhibits: Exhibit[];
}

/**
 * ExploreSection
 * "Explore" pillar — Virtual Museum & Exhibitions. Real, published
 * exhibits linked straight into their 3D room.
 */
export function ExploreSection({ exhibits }: ExploreSectionProps) {
  const copy = siteConfig.sections.explore;

  return (
    <>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      {exhibits.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {exhibits.map((exhibit) => (
            <ExhibitTile key={exhibit.id} exhibit={exhibit} href={`/museum/${exhibit.slug}`} eyebrow="Step Inside" />
          ))}
        </div>
      ) : (
        <p className="mb-10" style={{ color: "var(--hp-charcoal-70)" }}>
          3D exhibits are being prepared — check back soon.
        </p>
      )}

      <CtaButton href={copy.link.href}>{copy.link.label}</CtaButton>
    </>
  );
}
