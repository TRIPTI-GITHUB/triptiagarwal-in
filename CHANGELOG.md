# Changelog

## Unreleased — Homepage Redesign

### Changed
- **`/` (the homepage) now renders the redesigned design** — six pillars (Explore, Discover, Learn, Stories, Community, About), a museum/editorial-style hero, and a closing call-to-action band. Promoted from its `/home-preview` draft after review.
- `next.config.ts` — added `images.remotePatterns` for the project's Supabase Storage host, so `next/image` can optimize the real photos already stored there. Purely additive: no existing page used `next/image` before this change, so nothing else is affected.

### Added
- `app/home-old/page.tsx` — the previous homepage, archived at `/home-old` (not linked from nav, not indexed) for reference and easy rollback.
- `components/home-preview/` — every component the new homepage uses: `siteConfig.ts` (single source of truth for brand name, tagline, descriptor, section copy, links, and the one static image path), `PreviewHeader.tsx`, `PreviewFooter.tsx`, `HeroSection.tsx`, `ExploreSection.tsx`, `DiscoverSection.tsx`, `LearnSection.tsx`, `StoriesSection.tsx`, `CommunitySection.tsx`, `AboutSection.tsx`, `ClosingCtaBand.tsx`, plus shared pieces `SectionHeading.tsx`, `CtaButton.tsx`, `ExhibitTile.tsx`, `ComingSoonBadge.tsx`. (Directory name kept as `home-preview` for now — a purely cosmetic rename is noted as optional follow-up in `Roadmap.md`.)
- `app/home.css` — design tokens (warm cream/ivory, muted gold, sage green, charcoal) scoped to the homepage only via a `.hp-scope` wrapper class. Does not touch `app/globals.css`.

### Notes
- The root layout, `globals.css`, every other existing route, and the Supabase schema are unchanged — confirmed via `git diff`.
- The homepage reuses only real, already-published content (profile bio, exhibits, coins catalog stats, blog posts, journey milestones) — no invented facts, dates, or events. See `Roadmap.md` for the content gaps shown as honest placeholders instead.
- Zero client components — the entire homepage is Server Components; all interactivity (anchor scrolling, hover/focus states) is plain HTML/CSS.
