import { SectionHeading } from "@/components/home-preview/SectionHeading";
import { CtaButton } from "@/components/home-preview/CtaButton";
import { ExhibitTile } from "@/components/home-preview/ExhibitTile";
import { siteConfig } from "@/components/home-preview/siteConfig";
import type { Exhibit } from "@/lib/supabase/database.types";
import type { CoinStats } from "@/lib/coins/queries";

interface DiscoverSectionProps {
  exhibits: Exhibit[];
  coinStats: CoinStats;
}

const STATS: { key: keyof CoinStats; label: string }[] = [
  { key: "totalCoins", label: "Coins in the collection" },
  { key: "totalCountries", label: "Countries represented" },
  { key: "totalCompositions", label: "Distinct compositions" },
];

/**
 * DiscoverSection
 * "Discover" pillar — Philately, Numismatics & Collections. Real coin
 * catalog stats plus a second slice of real published exhibits.
 */
export function DiscoverSection({ exhibits, coinStats }: DiscoverSectionProps) {
  const copy = siteConfig.sections.discover;

  return (
    <>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {STATS.map((stat) => (
          <div
            key={stat.key}
            className="rounded-sm px-5 py-4 border"
            style={{ backgroundColor: "var(--hp-white)", borderColor: "var(--hp-border)" }}
          >
            <dt className="text-sm" style={{ color: "var(--hp-charcoal-70)" }}>
              {stat.label}
            </dt>
            <dd className="text-3xl font-semibold mt-1" style={{ color: "var(--hp-charcoal)" }}>
              {coinStats[stat.key].toLocaleString()}
            </dd>
          </div>
        ))}
      </dl>

      {exhibits.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {exhibits.map((exhibit) => (
            <ExhibitTile key={exhibit.id} exhibit={exhibit} />
          ))}
        </div>
      ) : (
        <p className="mb-10" style={{ color: "var(--hp-charcoal-70)" }}>
          More collections are being curated — check back soon.
        </p>
      )}

      <CtaButton href={copy.link.href}>{copy.link.label}</CtaButton>
    </>
  );
}
