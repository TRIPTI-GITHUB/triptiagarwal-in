import { siteConfig } from "@/components/home-preview/siteConfig";

/**
 * PreviewFooter
 * Light closing band for the /home-preview redesign itself - separate
 * from the site's global <Footer/> (rendered by the root layout below
 * this on every route, untouched by this work).
 */
export function PreviewFooter() {
  return (
    <footer className="w-full border-t" style={{ borderColor: "var(--hp-border)", backgroundColor: "var(--hp-ivory)" }}>
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10 text-center">
        <p className="font-heading text-base font-semibold" style={{ color: "var(--hp-charcoal)" }}>
          {siteConfig.brandName}
        </p>
        <p className="text-sm italic mt-1" style={{ color: "var(--hp-charcoal-70)" }}>
          {siteConfig.tagline}
        </p>
        <p className="text-xs mt-6" style={{ color: "var(--hp-charcoal-50)" }}>
          {siteConfig.footer.note}
        </p>
      </div>
    </footer>
  );
}
