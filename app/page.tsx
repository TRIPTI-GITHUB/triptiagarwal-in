import type { Metadata } from "next";
import "./home.css";
import { PreviewHeader } from "@/components/home-preview/PreviewHeader";
import { PreviewFooter } from "@/components/home-preview/PreviewFooter";
import { HeroSection } from "@/components/home-preview/HeroSection";
import { ExploreSection } from "@/components/home-preview/ExploreSection";
import { DiscoverSection } from "@/components/home-preview/DiscoverSection";
import { LearnSection } from "@/components/home-preview/LearnSection";
import { StoriesSection } from "@/components/home-preview/StoriesSection";
import { CommunitySection } from "@/components/home-preview/CommunitySection";
import { AboutSection } from "@/components/home-preview/AboutSection";
import { ClosingCtaBand } from "@/components/home-preview/ClosingCtaBand";
import { siteConfig } from "@/components/home-preview/siteConfig";
import { createClient } from "@/lib/supabase/server";
import { fetchPublishedPosts } from "@/lib/blog/queries";
import { fetchCoinFacetsAndStats } from "@/lib/coins/queries";
import { milestones } from "@/data/milestones";
import type { Profile, Exhibit } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: { absolute: siteConfig.brandName },
  description:
    "A digital space dedicated to exploring history through philately, numismatics, postal heritage and storytelling — featuring curated collections, award-winning exhibits, educational programmes, and a growing community of collectors.",
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.brandName,
    description: siteConfig.tagline,
    type: "website",
  },
};

interface SectionShellProps {
  id: string;
  background: string;
  children: React.ReactNode;
}

function SectionShell({ id, background, children }: SectionShellProps) {
  return (
    <section id={id} className="w-full" style={{ backgroundColor: background }}>
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 md:py-20">{children}</div>
    </section>
  );
}

/**
 * Home
 * The site's homepage, built around six pillars (Explore, Discover,
 * Learn, Stories, Community, About) plus a hero and a closing
 * call-to-action band. Every section queries the same real Supabase
 * tables and static content the rest of the site already uses.
 * Design tokens and copy are scoped to this page via home.css and
 * components/home-preview/siteConfig.ts respectively. The previous
 * homepage is archived at /home-old.
 */
export default async function Home() {
  const supabase = await createClient();

  const [{ data: profile }, { data: exhibits }, posts, coinData] = await Promise.all([
    supabase.from("profiles").select("*").limit(1).maybeSingle<Profile>(),
    supabase
      .from("exhibits")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(7)
      .returns<Exhibit[]>(),
    fetchPublishedPosts(supabase),
    fetchCoinFacetsAndStats(supabase),
  ]);

  const allExhibits = exhibits ?? [];
  const heroExhibit = allExhibits.find((e) => e.cover_image_url) ?? null;
  const remainingExhibits = allExhibits.filter((e) => e.id !== heroExhibit?.id);
  const exploreExhibits = remainingExhibits.slice(0, 3);
  const discoverExhibits = remainingExhibits.slice(3, 6);
  const recentPosts = posts.slice(0, 3);

  const workshopMilestones = milestones.filter((m) => m.categories.includes("workshop")).slice(-3);
  const communityMilestones = milestones.filter((m) => m.categories.includes("community")).slice(-3);

  const heroImage = heroExhibit?.cover_image_url
    ? { src: heroExhibit.cover_image_url, alt: heroExhibit.title }
    : null;

  return (
    <div className="hp-scope">
      <PreviewHeader />

      <HeroSection image={heroImage} />

      <SectionShell id="explore" background="var(--hp-white)">
        <ExploreSection exhibits={exploreExhibits} />
      </SectionShell>

      <SectionShell id="discover" background="var(--hp-ivory)">
        <DiscoverSection exhibits={discoverExhibits} coinStats={coinData.stats} />
      </SectionShell>

      <SectionShell id="learn" background="var(--hp-white)">
        <LearnSection workshopMilestones={workshopMilestones} />
      </SectionShell>

      <SectionShell id="stories" background="var(--hp-sage-tint)">
        <StoriesSection posts={recentPosts} />
      </SectionShell>

      <SectionShell id="community" background="var(--hp-white)">
        <CommunitySection communityMilestones={communityMilestones} />
      </SectionShell>

      <SectionShell id="about" background="var(--hp-ivory)">
        <AboutSection profile={profile} />
      </SectionShell>

      <SectionShell id="join" background="var(--hp-cream)">
        <ClosingCtaBand />
      </SectionShell>

      <PreviewFooter />
    </div>
  );
}
