# Roadmap

## Homepage Redesign

**Status:** Live at `/` as of this change. The previous homepage is archived at `/home-old` (not linked, not indexed) for reference and rollback.

### Known content gaps (shown honestly, not fabricated)
- **Academy & School Programmes** — no dedicated page exists yet. The Learn section surfaces real workshop history and institutions reached (`data/milestones.ts`) with a transparency note and a link to the real `/journey` page.
- **Events & Collectors calendar** — no dedicated events/calendar page or database table exists yet. The Community section surfaces real community milestones and national media coverage, with a transparency note and a link to `/journey`.
- **Subscribe** — no newsletter/subscribe feature exists anywhere in the codebase. Shown as a plain "Coming soon" tag in the closing CTA band, never a clickable link.
- **Join** — no membership/community-join feature exists. Shown the same way, as "Coming soon."
- **Discover's second row of exhibits** — currently empty; as of this writing only ~2 exhibits are published with cover images, so this grid fills in naturally as more are published. Not a bug.
- Pre-existing "Coming Soon" stub pages elsewhere on the site, unrelated to this redesign but worth tracking: `/collections/thematic-highlights`, `/gallery/video`, `/about/recognition`.

### Optional follow-up cleanup (not done yet, not blocking)
- `components/home-preview/` and its component names (`PreviewHeader`, `PreviewFooter`, etc.) still carry their draft-stage "preview" naming now that this is the live homepage. Purely cosmetic — renaming the directory means updating every import across `app/page.tsx` and the components themselves. Worth doing next time this area is touched, not urgent.

### Suggested next steps
1. If a real Academy & School Programmes page or a real Events/Community page gets built, replace the two "note" placeholders above with real links.
2. If a newsletter or membership feature is wanted, scope it as its own task before wiring up "Subscribe" / "Join."
3. Decide how long to keep `/home-old` around before deleting it for good.
