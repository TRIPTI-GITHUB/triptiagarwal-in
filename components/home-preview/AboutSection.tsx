import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/home-preview/SectionHeading";
import { CtaButton } from "@/components/home-preview/CtaButton";
import { siteConfig } from "@/components/home-preview/siteConfig";
import { awardHighlights } from "@/data/milestones";
import type { Profile } from "@/lib/supabase/database.types";

interface AboutSectionProps {
  profile: Pick<Profile, "full_name" | "bio" | "avatar_url" | "about_photos" | "contact_phone" | "contact_email"> | null;
}

function firstParagraph(bio: string): string {
  return bio.split(/\n{2,}/).filter(Boolean)[0] ?? bio;
}

/**
 * AboutSection
 * "About" pillar — Tripti's Journey, Awards & Contact. Real bio
 * excerpt and real award highlights only (data/milestones.ts), with
 * links to the real /about and /contact pages.
 */
export function AboutSection({ profile }: AboutSectionProps) {
  const copy = siteConfig.sections.about;
  const supportingPhoto = profile?.about_photos?.find((p) => p.role === "supporting") ?? null;
  const photoUrl = supportingPhoto?.url ?? profile?.avatar_url ?? null;
  const photoAlt = supportingPhoto?.alt || profile?.full_name || "";

  return (
    <>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center mb-10">
        <div
          className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-sm"
          style={{ backgroundColor: "var(--hp-sage-tint)" }}
        >
          {photoUrl ? (
            <Image
              src={photoUrl}
              alt={photoAlt}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center text-sm italic"
              style={{ color: "var(--hp-charcoal-50)" }}
            >
              Photo coming soon
            </div>
          )}
        </div>

        <div>
          {profile?.bio ? (
            <p className="text-lg leading-relaxed whitespace-pre-line mb-6" style={{ color: "var(--hp-charcoal)" }}>
              {firstParagraph(profile.bio)}
            </p>
          ) : (
            <p className="italic mb-6" style={{ color: "var(--hp-charcoal-50)" }}>
              Profile information is being added — check back soon.
            </p>
          )}
          <Link href={copy.link.href} className="font-medium underline underline-offset-4" style={{ color: "var(--hp-sage-text)" }}>
            {copy.link.label} →
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {awardHighlights.map((award) => (
          <div
            key={award.title}
            className="rounded-sm border p-6 text-center"
            style={{ backgroundColor: "var(--hp-white)", borderColor: "var(--hp-border)" }}
          >
            <h3 className="font-heading text-lg font-semibold mb-2" style={{ color: "var(--hp-sage-text)" }}>
              {award.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--hp-charcoal-70)" }}>
              {award.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <CtaButton href="/journey">See the Full Journey &amp; Awards</CtaButton>
        <CtaButton href="/contact" variant="secondary">
          Get in Touch
        </CtaButton>
      </div>
    </>
  );
}
