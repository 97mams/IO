import { convexQuery } from '@convex-dev/react-query'
import { Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { api } from 'convex/_generated/api'
import { ImageIcon } from 'lucide-react'

const imagesQuery = convexQuery(api.images.list, {})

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
          <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {images.map((image, index) => (
              <figure key={image._id} className="mb-6 break-inside-avoid">
                <div className="bg-paper overflow-hidden border border-ink/10">
                  {image.url ? (
                    <img
                      src={image.url}
                      alt={image.title}
                      loading="lazy"
                      className="h-auto w-full transition-transform duration-500 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="text-ink/50 flex aspect-square items-center justify-center text-sm">
                      Aperçu indisponible
                    </div>
                  )}
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-serif text-lg">{image.title}</span>
                  <span className="text-[11px] tracking-[0.2em] text-ink/40 uppercase">
                    {String(index + 1).padStart(2, '0')}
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
