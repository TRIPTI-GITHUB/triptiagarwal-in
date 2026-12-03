# Changelog

## Unreleased — Homepage Redesign Preview

### Added
- `/home-preview` — an isolated, un-indexed preview of a redesigned homepage, built around six pillars (Explore, Discover, Learn, Stories, Community, About), a museum/editorial-style hero, and a closing call-to-action band.
- `components/home-preview/` — every component used by the preview: `siteConfig.ts` (single source of truth for brand name, tagline, descriptor, section copy, links, and the one static image path), `PreviewHeader.tsx`, `PreviewFooter.tsx`, `HeroSection.tsx`, `ExploreSection.tsx`, `DiscoverSection.tsx`, `LearnSection.tsx`, `StoriesSection.tsx`, `CommunitySection.tsx`, `AboutSection.tsx`, `ClosingCtaBand.tsx`, plus shared pieces `SectionHeading.tsx`, `CtaButton.tsx`, `ExhibitTile.tsx`, `ComingSoonBadge.tsx`.
- `app/home-preview/page.tsx` — Server Component that fetches real data (profile, exhibits, blog posts, coin stats, journey milestones) from the existing Supabase tables and static content, and passes it down as props.
- `app/home-preview/home-preview.css` — design tokens (warm cream/ivory, muted gold, sage green, charcoal) scoped to `/home-preview` only via a `.hp-scope` wrapper class. Does not touch `app/globals.css`.

### Changed
- `next.config.ts` — added `images.remotePatterns` for the project's Supabase Storage host, so `next/image` can optimize the real photos already stored there. Purely additive: no existing page used `next/image` before this change, so nothing else is affected.

### Notes
- The live homepage (`/`), root layout, `globals.css`, every other existing route, and the Supabase schema are unchanged — confirmed via `git diff`.
- The preview reuses only real, already-published content (profile bio, exhibits, coins catalog stats, blog posts, journey milestones) — no invented facts, dates, or events. See `Roadmap.md` for the content gaps shown as honest placeholders instead.
- Zero client components — the entire preview is Server Components; all interactivity (anchor scrolling, hover/focus states) is plain HTML/CSS.
