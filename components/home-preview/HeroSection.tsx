import Image from "next/image";
import { siteConfig } from "@/components/home-preview/siteConfig";
import { CtaButton } from "@/components/home-preview/CtaButton";
import type { StaticImage } from "@/components/home-preview/siteConfig";

interface HeroSectionProps {
  image: StaticImage | null;
}

/**
 * HeroSection
 * Museum/editorial hero: a large real collection photo up top, with
 * the brand name (the page's single <h1>), tagline, and descriptor set
 * on a plain light panel below it - rather than text overlaid on the
 * photo - so every word stays on a light background with no contrast
 * risk, per the "light backgrounds only" design rule.
 */
export function HeroSection({ image }: HeroSectionProps) {
  return (
    <section id="top" className="w-full">
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full" style={{ backgroundColor: "var(--hp-charcoal)" }} />
        )}
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center hp-animate-in">
        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] mb-4" style={{ color: "var(--hp-gold-text)" }}>
          {siteConfig.descriptor}
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight" style={{ color: "var(--hp-charcoal)" }}>
          {siteConfig.brandName}
        </h1>
        <p className="text-lg md:text-xl italic mb-10" style={{ color: "var(--hp-charcoal-70)" }}>
          {siteConfig.tagline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <CtaButton href={siteConfig.hero.primaryCta.href} variant="primary">
            {siteConfig.hero.primaryCta.label}
          </CtaButton>
          <CtaButton href={siteConfig.hero.secondaryCta.href} variant="secondary">
            {siteConfig.hero.secondaryCta.label}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
