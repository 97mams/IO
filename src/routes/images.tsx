import { createFileRoute } from '@tanstack/react-router'
import { ImageGallery } from '~/components/image-gallery'
import { Skeleton } from '~/components/ui/skeleton'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/images')({
  head: () => ({
    meta: seo({
      title: 'Galerie — Sary',
      description: 'Parcourez, téléversez et téléchargez les images partagées.',
    }),
  }),
  pendingComponent: GallerySkeleton,
  component: ImagesPage,
})

function ImagesPage() {
  return <ImageGallery />
}

function GallerySkeleton() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-9 w-32" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton className="aspect-square w-full rounded-xl" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ))}
      </div>
    </div>
  )
}
