export function WebsiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-surface-container/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-headline text-[18px] font-bold tracking-tight text-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
        >
          AgriOS South Asia
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-on-surface-variant"
        >
          <a
            href="#capabilities"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Capabilities
          </a>
          <a
            href="#platform"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Platform
          </a>
          <a
            href="#results"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Results
          </a>
          <a
            href="#contact"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <a
            href="#contact"
            className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-label text-[13px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Request Demo
          </a>
        </div>
      </div>
    </header>
  );
}
