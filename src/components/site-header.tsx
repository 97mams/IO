export function SiteHeader() {
  return (
    <header className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="flex items-center justify-between border-b border-ink/15 py-6">
        <a href="#top" className="font-serif text-3xl font-semibold tracking-tight">
          io<span className="text-clay">.</span>
        </a>
        <nav className="hidden items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase sm:flex">
          <a
            href="#evenements"
            className="text-ink/60 transition-colors hover:text-ink"
          >
            Événements
          </a>
          <a
            href="#approche"
            className="text-ink/60 transition-colors hover:text-ink"
          >
            Approche
          </a>
        </nav>
        <a
          href="mailto:bonjour@io.studio"
          className="border-ink/40 hover:border-ink border-b pb-0.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors"
        >
          Contact
        </a>
      </div>
    </header>
  )
}
