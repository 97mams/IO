import { createFileRoute } from '@tanstack/react-router'
import { PortfolioGallery } from '~/components/portfolio-gallery'
import { Skeleton } from '~/components/ui/skeleton'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/portfolio')({
  head: () => ({
    meta: seo({
      title: 'Nos réalisations — io',
      description:
        'Un aperçu des mariages, anniversaires et célébrations photographiés par io.',
    }),
  }),
  pendingComponent: PortfolioSkeleton,
  component: PortfolioPage,
})

function PortfolioPage() {
  return <PortfolioGallery />
}

function PortfolioSkeleton() {
  return (
    <div className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="mt-6 h-12 w-2/3 max-w-xl" />
        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="mb-6 space-y-3 break-inside-avoid">
              <Skeleton className="aspect-[4/3] w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
