import { v } from 'convex/values'
import type { Doc, Id } from './_generated/dataModel'
import { mutation, query, type QueryCtx } from './_generated/server'
import { imageMetadataSchema } from '../src/lib/schemas'

const imageStatus = v.union(v.literal('pending'), v.literal('approved'))

/** Add the public storage URL to each image record. */
async function withUrls(ctx: QueryCtx, images: Doc<'images'>[]) {
  return await Promise.all(
    images.map(async (image) => ({
      ...image,
      url: await ctx.storage.getUrl(image.storageId),
    })),
  )
}

/** Short-lived URL used by the browser to POST a file straight into storage. */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl()
  },
})

/** Every image, newest first, with a public URL. Used by the admin gallery. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    const images = await ctx.db.query('images').order('desc').collect()
    return await withUrls(ctx, images)
  },
})

/** Only processed images, newest first. Used by the public portfolio. */
export const listApproved = query({
  args: {},
  handler: async (ctx) => {
    const images = await ctx.db
      .query('images')
      .withIndex('by_status', (q) => q.eq('status', 'approved'))
      .order('desc')
      .collect()
    return await withUrls(ctx, images)
  },
})

/** Used by the HTTP download endpoint to resolve a storage id to metadata. */
export const getByStorageId = query({
  args: { storageId: v.id('_storage') },
  handler: async (ctx, { storageId }) => {
    return await ctx.db
      .query('images')
      .withIndex('by_storage', (q) => q.eq('storageId', storageId))
      .first()
  },
})

/** Register an uploaded file in the database. Zod validates every field. */
export const save = mutation({
  args: {
    storageId: v.id('_storage'),
    fileName: v.string(),
    mimeType: v.string(),
    size: v.number(),
    title: v.string(),
  },
  handler: async (ctx, args) => {
    const data = imageMetadataSchema.parse(args)
    const storageId = data.storageId as Id<'_storage'>

    const fileMetadata = await ctx.db.system.get('_storage', storageId)
    if (!fileMetadata) {
      throw new Error("Le fichier téléversé est introuvable.")
    }

    return await ctx.db.insert('images', {
      storageId,
      fileName: data.fileName,
      mimeType: data.mimeType,
      size: data.size,
      title: data.title,
      status: 'pending',
      uploadedAt: Date.now(),
    })
  },
})

/** Mark an image as processed (approved) or put it back in the pending queue. */
export const setStatus = mutation({
  args: { id: v.id('images'), status: imageStatus },
  handler: async (ctx, { id, status }) => {
    await ctx.db.patch(id, { status })
  },
})

/** Delete both the database record and the stored file. */
export const remove = mutation({
  args: { id: v.id('images') },
  handler: async (ctx, { id }) => {
    const image = await ctx.db.get(id)
    if (!image) return

    await ctx.storage.delete(image.storageId)
    await ctx.db.delete(id)
  },
})
