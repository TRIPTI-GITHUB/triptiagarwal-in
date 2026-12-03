import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allows next/image to optimize photos already stored in the
    // project's Supabase Storage buckets (exhibits, posts, profile,
    // milestones) - additive only, no existing page currently uses
    // next/image so this changes nothing for them.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fegcrymnvukdglzffeja.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
