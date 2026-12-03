/**
 * siteConfig
 * Single source of truth for every piece of copy, link, and image path
 * used across /home-preview. Edit values here - the brand name in
 * particular is defined ONCE (siteConfig.brandName) and every
 * component imports it rather than hardcoding the string, so renaming
 * the brand later means changing one line.
 *
 * Images that come from a live database table (exhibit covers, blog
 * cover photos, the profile photo) are intentionally left out of this
 * file - they're fetched fresh from Supabase in app/home-preview/page.tsx
 * so they always reflect whatever is actually published, and passed
 * down as props. Only the handful of real images with no backing
 * table (the Milestones archive photos) are referenced here directly.
 */

export interface NavAnchor {
  id: string;
  label: string;
}

export interface LinkConfig {
  label: string;
  href: string;
  /** True when the destination page doesn't exist yet - rendered as a disabled/"Coming soon" tag instead of a real link. */
  comingSoon?: boolean;
}

export interface StaticImage {
  src: string;
  alt: string;
}

export interface SectionCopy {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  link: LinkConfig;
  /** Only set for sections with no backing database table, using a known-stable static photo. */
  image?: StaticImage;
  /** Short transparency note shown when the section's content stands in for a page that doesn't exist yet. */
  note?: string;
}

const MILESTONES_BUCKET =
  "https://fegcrymnvukdglzffeja.supabase.co/storage/v1/object/public/Milestones";

export const siteConfig = {
  brandName: "Collectoria by Tripti Agarwal",
  tagline: "Preserving the Past. Inspiring the Future.",
  descriptor: "A World of Collections, Culture & Discovery",

  nav: [
    { id: "explore", label: "Explore" },
    { id: "discover", label: "Discover" },
    { id: "learn", label: "Learn" },
    { id: "stories", label: "Stories" },
    { id: "community", label: "Community" },
    { id: "about", label: "About" },
  ] satisfies NavAnchor[],

  hero: {
    primaryCta: { label: "Start Exploring", href: "#explore" } satisfies LinkConfig,
    secondaryCta: { label: "Step Into the 3D Museum", href: "/museum" } satisfies LinkConfig,
  },

  sections: {
    explore: {
      id: "explore",
      eyebrow: "Explore",
      title: "Virtual Museum & Exhibitions",
      description:
        "Step into a 3D museum built sheet by sheet from real exhibitions — walk the halls, meet Dak, and stand in front of award-winning displays of stamps and coins exactly as visitors did.",
      link: { label: "Enter the 3D Museum", href: "/museum" },
    } satisfies SectionCopy,

    discover: {
      id: "discover",
      eyebrow: "Discover",
      title: "Philately, Numismatics & Collections",
      description:
        "A growing catalog of coins and curated exhibits spanning countries, compositions, and a decade of collecting — organised so you can browse by theme, country, or year.",
      link: { label: "Browse the Collections", href: "/exhibits" },
    } satisfies SectionCopy,

    learn: {
      id: "learn",
      eyebrow: "Learn",
      title: "Academy & School Programmes",
      description:
        "Hands-on sessions that turn history into a hunt for treasure: postcard-writing workshops, coin-spotting activities, and story-led visits that have reached classrooms at Green Lawn Academy, Him Jyoti School, and beyond — fun for curious kids, reassuring for parents who want screen-free learning that sticks.",
      link: { label: "See the Full Journey", href: "/journey" },
      image: {
        src: `${MILESTONES_BUCKET}/Tripti%20Journey%202024.jpeg`,
        alt: "A collage of photos from Tripti Agarwal's 2024 philately and numismatics journey, including school and community workshops.",
      },
      note: "A dedicated Academy & School Programmes page is being prepared.",
    } satisfies SectionCopy,

    stories: {
      id: "stories",
      eyebrow: "Stories",
      title: "Blogs & Heritage Stories",
      description:
        "Real stories from exhibitions, workshops, and a decade of postal and numismatic discovery — written in Tripti's own words.",
      link: { label: "Read All Stories", href: "/blog" },
    } satisfies SectionCopy,

    community: {
      id: "community",
      eyebrow: "Community",
      title: "Events & Collectors",
      description:
        "A decade-long thread of meetups, society memberships, and Postcrossing activity — real milestones from a growing circle of collectors.",
      link: { label: "See Community Milestones", href: "/journey" },
      note: "A dedicated events calendar is being prepared.",
    } satisfies SectionCopy,

    about: {
      id: "about",
      eyebrow: "About",
      title: "Tripti's Journey, Awards & Contact",
      description:
        "A decade-long journey through philately, numismatics, and postal heritage — from a single Facebook post to national exhibitions and international recognition.",
      link: { label: "Read the Full Story", href: "/about" },
    } satisfies SectionCopy,
  },

  closingCta: {
    title: "Be Part of the Story",
    description: "A growing community of collectors, students, and heritage enthusiasts — join in however suits you.",
    items: [
      { label: "Explore", href: "#explore" },
      { label: "Collaborate", href: "/contact" },
      { label: "Subscribe", href: "#", comingSoon: true },
      { label: "Join", href: "#", comingSoon: true },
    ] satisfies LinkConfig[],
  },

  footer: {
    note: "This is a private design preview of a redesigned homepage — not linked from the live site navigation.",
  },
};
