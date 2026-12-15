import { Link, useLocation } from '@tanstack/react-router'
import { getLocation } from '~/utils/helper.js'

export function SiteHeader() {
  const location = useLocation({
    select: (location) => location.href
  })
  const locationPath = getLocation(location)
  return (
    <header className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="flex items-center justify-between border-b border-ink/15 py-6">
        <Link to="/">
          <img src="/Logo2.png" alt="logo" className="h-8 w-10 object-contain" />
        </Link>
        {locationPath === "team" ? "" : (
        <nav className="hidden items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase sm:flex">
          <a
            href="#evenements"
            className="text-ink/60 transition-colors hover:text-ink"
          >
            Événements
          </a>
          <Link
            to="/portfolio"
            className="text-ink/60 transition-colors hover:text-ink"
            activeProps={{ className: 'text-ink' }}
          >
            Réalisations
          </Link>
          <a
            href="#approche"
            className="text-ink/60 transition-colors hover:text-ink"
          >
            Approche
          </a>
        </nav>)}
        {locationPath ==="team"?"":<a
          href="mailto:bonjour@io.studio"
          className="border-ink/40 hover:border-ink border-b pb-0.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors"
        >
          Contact
        </a>}
      </div>
    </header>
  )
}
