import { siteConfig } from "@/components/home-preview/siteConfig";

/**
 * PreviewHeader
 * Light, in-page brand bar for the /home-preview redesign itself -
 * separate from the site's global <Header/> (rendered by the root
 * layout above this on every route, untouched by this work). Plain
 * anchor links, no client-side JS needed for in-page scrolling.
 */
export function PreviewHeader() {
  return (
    <header className="w-full border-b" style={{ borderColor: "var(--hp-border)", backgroundColor: "var(--hp-cream)" }}>
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <a
          href="#top"
          className="font-heading text-base md:text-lg font-semibold tracking-tight"
          style={{ color: "var(--hp-charcoal)" }}
        >
          {siteConfig.brandName}
        </a>

        <nav aria-label="Section navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {siteConfig.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs uppercase tracking-widest transition-colors"
              style={{ color: "var(--hp-charcoal-70)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
