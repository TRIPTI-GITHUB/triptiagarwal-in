import Link from "next/link";
import Image from "next/image";
import type { Exhibit } from "@/lib/supabase/database.types";

interface ExhibitTileProps {
  exhibit: Exhibit;
  href?: string;
  eyebrow?: string;
}

const TYPE_LABELS: Record<Exhibit["type"], string> = {
  stamps: "Philately",
  coins: "Numismatics",
  mixed: "Mixed Collection",
};

/**
 * ExhibitTile
 * /home-preview's own exhibit tile - same real data as the site-wide
 * ExhibitCard, but rendered with next/image (sized srcset, lazy by
 * default) instead of a plain <img>, and styled with this page's
 * scoped tokens instead of the global brand palette.
 */
export function ExhibitTile({ exhibit, href, eyebrow }: ExhibitTileProps) {
  return (
    <Link href={href ?? `/exhibits/${exhibit.slug}`} className="group block">
      <div
        className="relative aspect-[3/4] w-full overflow-hidden rounded-sm"
        style={{ backgroundColor: "var(--hp-sage-tint)" }}
      >
        {exhibit.cover_image_url ? (
          <Image
            src={exhibit.cover_image_url}
            alt={exhibit.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-sm italic"
            style={{ color: "var(--hp-charcoal-50)" }}
          >
            Cover coming soon
          </div>
        )}
      </div>

      <p className="mt-3 text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--hp-gold-text)" }}>
        {eyebrow ?? `${TYPE_LABELS[exhibit.type]} · ${exhibit.sheet_count} ${exhibit.sheet_count === 1 ? "Sheet" : "Sheets"}`}
      </p>
      <h3 className="font-heading text-lg font-semibold" style={{ color: "var(--hp-charcoal)" }}>
        {exhibit.title}
      </h3>
    </Link>
  );
}
