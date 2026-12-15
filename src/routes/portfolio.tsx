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
        <div className="mt-14 grid auto-rows-[140px] grid-flow-row-dense grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4 sm:gap-4">
          {['col-span-2 row-span-2', 'col-span-1 row-span-2', 'col-span-2 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1'].map(
            (span, index) => (
              <Skeleton key={index} className={span} />
            ),
          )}
        </div>
      </div>
    </div>
  )
}
