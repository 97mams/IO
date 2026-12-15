export function SiteFooter() {
  return (
    <footer className="px-5 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 border-t border-ink/15 py-8 text-[11px] tracking-[0.2em] text-ink/45 uppercase">
        <span>© {new Date().getFullYear()} io — photographie d’événements</span>
        <span>Fait avec soin, pour les souvenirs.</span>
      </div>
    </footer>
  )
}
