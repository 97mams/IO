import { convexQuery } from '@convex-dev/react-query'
import { Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { api } from 'convex/_generated/api'
import { ImageIcon } from 'lucide-react'

const imagesQuery = convexQuery(api.images.list, {})

/** Motif bento répété sur la grille : une grande image, puis des formats variés. */
const bentoSpans = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-2',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
]

export function PortfolioGallery() {
  const { data: images } = useSuspenseQuery(imagesQuery)

  return (
    <div className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-[11px] font-medium tracking-[0.25em] text-ink/50 uppercase">
          Portfolio / Nos réalisations
        </p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="font-serif text-4xl tracking-tight sm:text-6xl">
            Un aperçu de notre travail
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-ink/60">
            Mariages, anniversaires et célébrations : quelques instants gardés
            pour ceux qui comptent.
          </p>
        </div>

        {images.length === 0 ? (
          <div className="mt-14 flex min-h-72 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-ink/20 p-10 text-center">
            <ImageIcon className="text-ink/40 size-10" />
            <h2 className="font-serif text-2xl">Pas encore de réalisations</h2>
            <p className="text-ink/60 max-w-md text-sm">
              Les images ajoutées apparaîtront ici automatiquement.
            </p>
            <Link
              to="/images"
              className="mt-2 border-b border-ink pb-0.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors hover:border-clay hover:text-clay"
            >
              Ajouter une image
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid auto-rows-[140px] grid-flow-row-dense grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4 sm:gap-4">
            {images.map((image, index) => (
              <figure
                key={image._id}
                className={`group relative overflow-hidden border border-ink/10 ${bentoSpans[index % bentoSpans.length]}`}
              >
                {image.url ? (
                  <img
                    src={image.url}
                    alt={image.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="text-ink/50 flex size-full items-center justify-center text-sm">
                    Aperçu indisponible
                  </div>
                )}
                <span className="absolute top-3 left-3 rounded-full bg-ink/50 px-2 py-1 text-[11px] tracking-[0.2em] text-paper backdrop-blur-sm">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-4 pt-10 pb-4 text-paper">
                  <span className="font-serif text-base leading-tight sm:text-lg">
                    {image.title}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
