import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  images: defineTable({
    storageId: v.id('_storage'),
    fileName: v.string(),
    mimeType: v.string(),
    size: v.number(),
    title: v.string(),
    status: v.union(v.literal('pending'), v.literal('approved')),
    uploadedAt: v.number(),
  })
    .index('by_storage', ['storageId'])
    .index('by_status', ['status']),
})
