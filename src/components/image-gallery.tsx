import { useConvexMutation } from '@convex-dev/react-query'
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from '@tanstack/react-query'
import { api } from 'convex/_generated/api'
import type { Id } from 'convex/_generated/dataModel'
import {
  Check,
  Download,
  ImagePlus,
  Loader2,
  RotateCcw,
  Trash2,
} from 'lucide-react'
import * as React from 'react'
import { toast } from 'sonner'
import { Button } from '~/components/ui/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '~/components/ui/dialog'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import {
  allowedMimeTypes,
  formatBytes,
  uploadFormSchema,
  validateImageFile,
} from '~/lib/schemas'
import { approvedImagesQuery, imagesQuery } from '~/lib/queries'

export function ImageGallery() {
  const queryClient = useQueryClient()
  const { data: images } = useSuspenseQuery(imagesQuery)

  const removeImage = useConvexMutation(api.images.remove)
  const remove = useMutation({ mutationFn: removeImage })
  const updateStatus = useConvexMutation(api.images.setStatus)
  const setStatus = useMutation({ mutationFn: updateStatus })

  const approvedCount = images.filter((image) => image.status === 'approved').length
  const pendingCount = images.length - approvedCount

  async function refresh() {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: imagesQuery.queryKey }),
      queryClient.invalidateQueries({ queryKey: approvedImagesQuery.queryKey }),
    ])
  }

  async function handleDelete(id: Id<'images'>) {
    try {
      await remove.mutateAsync({ id })
      await refresh()
      toast.success('Image supprimée')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Échec de la suppression')
    }
  }

  async function handleStatus(id: Id<'images'>, status: 'pending' | 'approved') {
    try {
      await setStatus.mutateAsync({ id, status })
      await refresh()
      toast.success(status === 'approved' ? 'Image traitée' : 'Image remise en attente')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Échec de la mise à jour')
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Galerie</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {images.length === 0
              ? "Aucune image pour l'instant — téléversez la première."
              : `${images.length} image${images.length === 1 ? '' : 's'} · ${approvedCount} traitée${approvedCount === 1 ? '' : 's'} · ${pendingCount} en attente`}
          </p>
        </div>
        <UploadDialog />
      </div>

      {images.length === 0 ? (
        <div className="bg-card flex min-h-64 flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-10 text-center">
          <ImagePlus className="text-muted-foreground size-10" />
          <h2 className="text-lg font-semibold">Votre galerie est vide</h2>
          <p className="text-muted-foreground max-w-sm text-sm">
            Téléversez une image pour la partager avec tous les utilisateurs de cette application.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {images.map((image) => (
            <Card
              key={image._id}
              className="group gap-0 overflow-hidden py-0 shadow-sm"
            >
              <div className="bg-muted relative aspect-square overflow-hidden">
                {image.url ? (
                  <img
                    src={image.url}
                    alt={image.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="text-muted-foreground flex size-full items-center justify-center text-sm">
                    Aperçu indisponible
                  </div>
                )}
              </div>

              <CardHeader className="gap-1 p-4 pb-0">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="truncate text-base">
                    {image.title}
                  </CardTitle>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase ${
                      image.status === 'approved'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {image.status === 'approved' ? 'Traité' : 'En attente'}
                  </span>
                </div>
                <CardDescription className="truncate text-xs">
                  {image.fileName} · {formatBytes(image.size)}
                </CardDescription>
              </CardHeader>

              <CardFooter className="flex items-center justify-between gap-2 p-4 pt-2">
                <Button asChild variant="outline" size="sm">
                  <a href={getDownloadUrl(image.storageId)} download={image.fileName}>
                    <Download />
                    Télécharger
                  </a>
                </Button>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    title={
                      image.status === 'approved'
                        ? 'Remettre en attente'
                        : 'Marquer comme traitée'
                    }
                    aria-label={`${image.status === 'approved' ? 'Remettre en attente' : 'Marquer comme traitée'} : ${image.title}`}
                    disabled={setStatus.isPending}
                    onClick={() =>
                      handleStatus(
                        image._id,
                        image.status === 'approved' ? 'pending' : 'approved',
                      )
                    }
                  >
                    {image.status === 'approved' ? <RotateCcw /> : <Check className="text-emerald-600" />}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Supprimer ${image.title}`}
                    disabled={remove.isPending}
                    onClick={() => handleDelete(image._id)}
                  >
                    <Trash2 className="text-destructive" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

function UploadDialog() {
  const queryClient = useQueryClient()
  const [open, setOpen] = React.useState(false)
  const [file, setFile] = React.useState<File | null>(null)
  const [preview, setPreview] = React.useState<string | null>(null)
  const [title, setTitle] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)
  const [isUploading, setIsUploading] = React.useState(false)

  const generateUploadUrl = useConvexMutation(api.images.generateUploadUrl)
  const saveImage = useConvexMutation(api.images.save)
  const generateUrl = useMutation({ mutationFn: generateUploadUrl })
  const save = useMutation({ mutationFn: saveImage })

  React.useEffect(() => {
    if (!preview) return
    return () => URL.revokeObjectURL(preview)
  }, [preview])

  function reset() {
    setFile(null)
    setPreview(null)
    setTitle('')
    setError(null)
    setIsUploading(false)
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) reset()
    setOpen(nextOpen)
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0]
    if (!selected) return

    const message = validateImageFile(selected)
    if (message) {
      setError(message)
      setFile(null)
      setPreview(null)
      return
    }

    setError(null)
    setFile(selected)
    setTitle((current) => current || selected.name.replace(/\.[^.]+$/, ''))
    setPreview(URL.createObjectURL(selected))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!file) {
      setError('Veuillez choisir un fichier image.')
      return
    }

    setIsUploading(true)
    setError(null)

    try {
      const input = uploadFormSchema.parse({ title, file })

      const uploadUrl = await generateUrl.mutateAsync({})
      const response = await fetch(uploadUrl, {
        method: 'POST',
        headers: { 'Content-Type': input.file.type },
        body: input.file,
      })
      if (!response.ok) {
        throw new Error(`Échec du téléversement (${response.status})`)
      }

      const { storageId } = (await response.json()) as { storageId: string }

      await save.mutateAsync({
        storageId: storageId as Id<'_storage'>,
        fileName: input.file.name,
        mimeType: input.file.type,
        size: input.file.size,
        title: input.title,
      })

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: imagesQuery.queryKey }),
        queryClient.invalidateQueries({ queryKey: approvedImagesQuery.queryKey }),
      ])
      toast.success('Image téléversée')
      setOpen(false)
      reset()
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : 'Échec du téléversement'
      setError(message)
      toast.error(message)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <ImagePlus />
          Téléverser une image
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Téléverser une image</DialogTitle>
            <DialogDescription>
              PNG, JPEG, WebP, GIF ou AVIF, jusqu'à 10 Mo.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Label htmlFor="image-file">Fichier image</Label>
            <Input
              id="image-file"
              type="file"
              accept={allowedMimeTypes.join(',')}
              onChange={handleFileChange}
            />
            {preview && (
              <img
                src={preview}
                alt="Aperçu de l'image sélectionnée"
                className="bg-muted h-36 w-full rounded-md object-contain"
              />
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="image-title">Titre</Label>
            <Input
              id="image-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="ex. Coucher de soleil sur la baie"
              maxLength={80}
            />
          </div>

          {error && <p className="text-destructive text-sm">{error}</p>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Annuler
            </Button>
            <Button type="submit" disabled={!file || isUploading}>
              {isUploading && <Loader2 className="animate-spin" />}
              {isUploading ? 'Téléversement…' : 'Téléverser'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** Convex serves HTTP actions on the `.convex.site` host. */
function getDownloadUrl(storageId: string): string {
  const cloudUrl = import.meta.env.VITE_CONVEX_URL ?? ''
  const siteUrl =
    import.meta.env.VITE_CONVEX_SITE_URL ??
    cloudUrl.replace(/\.convex\.cloud$/, '.convex.site')

  return `${siteUrl}/download/${encodeURIComponent(storageId)}`
}
