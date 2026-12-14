import { Link } from '@tanstack/react-router'
import { Button } from '~/components/ui/button'

export function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-muted-foreground text-sm">Error 404</p>
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <Button asChild>
        <Link to="/images">Go to the gallery</Link>
      </Button>
    </div>
  )
}
