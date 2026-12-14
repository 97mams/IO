import { z } from 'zod'

export const MAX_IMAGE_SIZE = 10 * 1024 * 1024 // 10 MB

export const allowedMimeTypes = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'image/avif',
] as const

export type AllowedMimeType = (typeof allowedMimeTypes)[number]

/** Metadata sent to Convex when an image is saved. Shared by client and server. */
export const imageMetadataSchema = z.object({
  storageId: z.string().min(1),
  fileName: z.string().trim().min(1).max(255),
  mimeType: z.enum(allowedMimeTypes),
  size: z.number().int().positive().max(MAX_IMAGE_SIZE),
  title: z.string().trim().min(1).max(80),
})

export type ImageMetadata = z.infer<typeof imageMetadataSchema>

/** Validated by the upload dialog before any network request is made. */
export const uploadFormSchema = z.object({
  title: z.string().trim().min(1, "Donnez un titre à l'image.").max(80),
  file: z.custom<File>(
    (value) => value instanceof File,
    'Veuillez choisir un fichier image.',
  ),
})

/** Check a browser File before asking Convex for an upload URL. */
export function validateImageFile(file: File): string | null {
  if (!(file instanceof File)) return 'Veuillez choisir un fichier image.'
  if (!allowedMimeTypes.includes(file.type as AllowedMimeType)) {
    return "Format non pris en charge. Utilisez PNG, JPEG, WebP, GIF ou AVIF."
  }
  if (file.size === 0) return 'Ce fichier est vide.'
  if (file.size > MAX_IMAGE_SIZE) return "L'image doit faire moins de 10 Mo."
  return null
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
