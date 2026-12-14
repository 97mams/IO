import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Download, ImagePlus, Share2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '~/components/ui/button'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: seo({
      title: "io — partage d'images",
      description: 'Téléversez, partagez et téléchargez vos images.',
    }),
  }),
  component: Home,
})

function Home() {
  return (
    <div className="flex flex-col items-center gap-12 py-12 text-center">
      <section className="flex max-w-2xl flex-col items-center gap-6">
        <img
          src="/logo.png"
          alt="io"
          className="h-20 w-20 rounded-xl object-cover shadow-sm"
        />
        <span className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-xs font-medium">
          TanStack Start · Convex · shadcn/ui
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Partagez vos images, simplement.
        </h1>
        <p className="text-muted-foreground max-w-xl text-lg">
          Téléversez une image, retrouvez-les toutes dans une galerie et
          téléchargez celle que vous voulez en un clic.
        </p>
        <Button asChild size="lg">
          <Link to="/images">
            Ouvrir la galerie
            <ArrowRight />
          </Link>
        </Button>
      </section>

      <section className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        <Feature
          icon={<ImagePlus className="size-5" />}
          title="Téléverser"
          description="PNG, JPEG, WebP, GIF ou AVIF, jusqu'à 10 Mo."
        />
        <Feature
          icon={<Share2 className="size-5" />}
          title="Partager"
          description="Toutes les images sont réunies dans une galerie commune."
        />
        <Feature
          icon={<Download className="size-5" />}
          title="Télécharger"
          description="Enregistrez le fichier original en un clic."
        />
      </section>
    </div>
  )
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-card rounded-lg border p-5 text-left shadow-sm">
      <div className="bg-secondary mb-3 flex size-9 items-center justify-center rounded-md">
        {icon}
      </div>
      <h2 className="font-semibold">{title}</h2>
      <p className="text-muted-foreground mt-1 text-sm">{description}</p>
    </div>
  )
}
