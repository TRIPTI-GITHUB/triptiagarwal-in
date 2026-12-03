# Roadmap

## Homepage Redesign (`/home-preview`)

**Status:** In review. Live at `/home-preview` — not linked from any navigation, not indexed by search engines. Nothing here has been merged into the live `/` homepage.

### Known content gaps (shown honestly, not fabricated)
- **Academy & School Programmes** — no dedicated page exists yet. The Learn section surfaces real workshop history and institutions reached (`data/milestones.ts`) with a transparency note and a link to the real `/journey` page.
- **Events & Collectors calendar** — no dedicated events/calendar page or database table exists yet. The Community section surfaces real community milestones and national media coverage, with a transparency note and a link to `/journey`.
- **Subscribe** — no newsletter/subscribe feature exists anywhere in the codebase. Shown as a plain "Coming soon" tag in the closing CTA band, never a clickable link.
- **Join** — no membership/community-join feature exists. Shown the same way, as "Coming soon."
- **Discover's second row of exhibits** — currently empty; as of this writing only ~2 exhibits are published with cover images, so this grid fills in naturally as more are published. Not a bug.
- Pre-existing "Coming Soon" stub pages elsewhere on the live site, unrelated to this preview but worth tracking: `/collections/thematic-highlights`, `/gallery/video`, `/about/recognition`.

### Suggested next steps
1. Review `/home-preview` section by section and share feedback.
2. Decide whether and when to promote this design to the live `/` homepage.
3. If approved, build a real Academy & School Programmes page and a real Events/Community page to replace the two "note" placeholders above.
4. If a newsletter or membership feature is wanted, scope it as its own task before wiring up "Subscribe" / "Join".
