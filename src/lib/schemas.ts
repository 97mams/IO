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
  title: z.string().trim().min(1, 'Give the image a title.').max(80),
  file: z.custom<File>(
    (value) => value instanceof File,
    'Please choose an image file.',
  ),
})

/** Check a browser File before asking Convex for an upload URL. */
export function validateImageFile(file: File): string | null {
  if (!(file instanceof File)) return 'Please choose an image file.'
  if (!allowedMimeTypes.includes(file.type as AllowedMimeType)) {
    return 'Unsupported format. Use PNG, JPEG, WebP, GIF or AVIF.'
  }
  if (file.size === 0) return 'This file is empty.'
  if (file.size > MAX_IMAGE_SIZE) return 'The image must be smaller than 10 MB.'
  return null
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
