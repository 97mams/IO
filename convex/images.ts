import { v } from 'convex/values'
import type { Id } from './_generated/dataModel'
import { mutation, query } from './_generated/server'
import { imageMetadataSchema } from '../src/lib/schemas'

/** Short-lived URL used by the browser to POST a file straight into storage. */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl()
  },
})

/** The gallery feed, newest first, with a public URL for every image. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    const images = await ctx.db.query('images').order('desc').collect()

    return await Promise.all(
      images.map(async (image) => ({
        ...image,
        url: await ctx.storage.getUrl(image.storageId),
      })),
    )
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
      throw new Error('The uploaded file could not be found.')
    }

    return await ctx.db.insert('images', {
      storageId,
      fileName: data.fileName,
      mimeType: data.mimeType,
      size: data.size,
      title: data.title,
      uploadedAt: Date.now(),
    })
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
