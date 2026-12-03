import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/home-preview/SectionHeading";
import { CtaButton } from "@/components/home-preview/CtaButton";
import { siteConfig } from "@/components/home-preview/siteConfig";
import { formatEventDate } from "@/lib/utils";
import type { Post } from "@/lib/supabase/database.types";

interface StoriesSectionProps {
  posts: Post[];
}

/**
 * StoriesSection
 * "Stories" pillar — Blogs & Heritage Stories. Real, published posts
 * (newest first), each linking to its real /blog/[slug] page.
 */
export function StoriesSection({ posts }: StoriesSectionProps) {
  const copy = siteConfig.sections.stories;

  return (
    <>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group block rounded-sm overflow-hidden border"
              style={{ borderColor: "var(--hp-border)", backgroundColor: "var(--hp-white)" }}
            >
              {post.cover_image_url && (
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={post.cover_image_url}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="p-5">
                <p className="text-xs uppercase tracking-wide mb-2" style={{ color: "var(--hp-gold-text)" }}>
                  {formatEventDate(post.event_date)}
                </p>
                <h3 className="font-heading font-semibold text-lg mb-2" style={{ color: "var(--hp-charcoal)" }}>
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="text-sm leading-6" style={{ color: "var(--hp-charcoal-70)" }}>
                    {post.excerpt}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mb-10" style={{ color: "var(--hp-charcoal-70)" }}>
          No posts published yet — check back soon.
        </p>
      )}

      <CtaButton href={copy.link.href}>{copy.link.label}</CtaButton>
    </>
  );
}
