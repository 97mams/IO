import { convexQuery, useConvexMutation } from '@convex-dev/react-query'
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from '@tanstack/react-query'
import { api } from 'convex/_generated/api'
import type { Id } from 'convex/_generated/dataModel'
import {
  Download,
  ImagePlus,
  Loader2,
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

const imagesQuery = convexQuery(api.images.list, {})

export function ImageGallery() {
  const queryClient = useQueryClient()
  const { data: images } = useSuspenseQuery(imagesQuery)

  const removeImage = useConvexMutation(api.images.remove)
  const remove = useMutation({ mutationFn: removeImage })

  async function refresh() {
    await queryClient.invalidateQueries({ queryKey: imagesQuery.queryKey })
  }

  async function handleDelete(id: Id<'images'>) {
    try {
      await remove.mutateAsync({ id })
      await refresh()
      toast.success('Image deleted')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Delete failed')
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Gallery</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {images.length === 0
              ? 'No images yet — upload the first one.'
              : `${images.length} image${images.length === 1 ? '' : 's'} shared`}
          </p>
        </div>
        <UploadDialog />
      </div>

      {images.length === 0 ? (
        <div className="bg-card flex min-h-64 flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-10 text-center">
          <ImagePlus className="text-muted-foreground size-10" />
          <h2 className="text-lg font-semibold">Your gallery is empty</h2>
          <p className="text-muted-foreground max-w-sm text-sm">
            Upload an image to share it with everyone using this app.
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
                    Preview unavailable
                  </div>
                )}
              </div>

              <CardHeader className="gap-1 p-4 pb-0">
                <CardTitle className="truncate text-base">
                  {image.title}
                </CardTitle>
                <CardDescription className="truncate text-xs">
                  {image.fileName} · {formatBytes(image.size)}
                </CardDescription>
              </CardHeader>

              <CardFooter className="flex items-center justify-between gap-2 p-4 pt-2">
                <Button asChild variant="outline" size="sm">
                  <a href={getDownloadUrl(image.storageId)} download={image.fileName}>
                    <Download />
                    Download
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${image.title}`}
                  disabled={remove.isPending}
                  onClick={() => handleDelete(image._id)}
                >
                  <Trash2 className="text-destructive" />
                </Button>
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
      setError('Please choose an image file.')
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
        throw new Error(`Upload failed (${response.status})`)
      }

      const { storageId } = (await response.json()) as { storageId: string }

      await save.mutateAsync({
        storageId: storageId as Id<'_storage'>,
        fileName: input.file.name,
        mimeType: input.file.type,
        size: input.file.size,
        title: input.title,
      })

      await queryClient.invalidateQueries({ queryKey: imagesQuery.queryKey })
      toast.success('Image uploaded')
      setOpen(false)
      reset()
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : 'Upload failed'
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
          Upload image
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Upload an image</DialogTitle>
            <DialogDescription>
              PNG, JPEG, WebP, GIF or AVIF, up to 10 MB.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Label htmlFor="image-file">Image file</Label>
            <Input
              id="image-file"
              type="file"
              accept={allowedMimeTypes.join(',')}
              onChange={handleFileChange}
            />
            {preview && (
              <img
                src={preview}
                alt="Selected image preview"
                className="bg-muted h-36 w-full rounded-md object-contain"
              />
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="image-title">Title</Label>
            <Input
              id="image-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Sunset over the bay"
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
              Cancel
            </Button>
            <Button type="submit" disabled={!file || isUploading}>
              {isUploading && <Loader2 className="animate-spin" />}
              {isUploading ? 'Uploading…' : 'Upload'}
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
