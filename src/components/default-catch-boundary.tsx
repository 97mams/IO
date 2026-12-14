import { Link, type ErrorComponentProps } from '@tanstack/react-router'
import { Button } from '~/components/ui/button'

export function DefaultCatchBoundary({ error, reset }: ErrorComponentProps) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-muted-foreground text-sm">Une erreur est survenue.</p>
      <h1 className="text-2xl font-semibold">
        {error instanceof Error ? error.message : 'Erreur inconnue'}
      </h1>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => reset()}>
          Réessayer
        </Button>
        <Button asChild>
          <Link to="/">Retour à l'accueil</Link>
        </Button>
      </div>
    </div>
  )
}
