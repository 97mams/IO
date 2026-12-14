import { Link } from '@tanstack/react-router'
import { Button } from '~/components/ui/button'

export function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-muted-foreground text-sm">Erreur 404</p>
      <h1 className="text-3xl font-semibold">Page introuvable</h1>
      <Button asChild>
        <Link to="/images">Aller à la galerie</Link>
      </Button>
    </div>
  )
}
