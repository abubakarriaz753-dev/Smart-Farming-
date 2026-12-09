export function WebsiteFooter() {
  return (
    <footer className="bg-surface border-t border-outline py-10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-[16px] font-bold text-on-surface">
            AgriOS South Asia
          </span>
          <span className="font-body text-[13px] text-on-surface-variant">
            Field-level unit economics &amp; offline estate operations · Lahore · Jhang · Sargodha · Multan
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-[13px] font-medium text-on-surface-variant">
          <a href="#capabilities" className="hover:text-on-surface hover:underline underline-offset-4">
            Capabilities
          </a>
          <a href="#platform" className="hover:text-on-surface hover:underline underline-offset-4">
            Platform
          </a>
          <a href="#results" className="hover:text-on-surface hover:underline underline-offset-4">
            Results
          </a>
          <a href="#contact" className="hover:text-on-surface hover:underline underline-offset-4">
            Request Demo
          </a>
          <span className="text-on-surface-variant/70">© 2026 AgriOS South Asia</span>
        </nav>
      </div>
    </footer>
  );
}
