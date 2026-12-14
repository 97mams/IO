import { httpRouter } from 'convex/server'
import { api } from './_generated/api'
import type { Id } from './_generated/dataModel'
import { httpAction } from './_generated/server'

const http = httpRouter()

/** GET /download/<storageId> forces the browser to save the file. */
http.route({
  pathPrefix: '/download/',
  method: 'GET',
  handler: httpAction(async (ctx, request) => {
    const url = new URL(request.url)
    const storageId = decodeURIComponent(
      url.pathname.slice('/download/'.length),
    )

    if (!storageId) {
      return new Response('Missing image id', { status: 400 })
    }

    const image = await ctx.runQuery(api.images.getByStorageId, {
      storageId: storageId as Id<'_storage'>,
    })
    if (!image) {
      return new Response('Image not found', { status: 404 })
    }

    const file = await ctx.storage.get(image.storageId)
    if (!file) {
      return new Response('File not found', { status: 404 })
    }

    const safeFileName = image.fileName.replace(/["\r\n]/g, '')

    return new Response(file, {
      status: 200,
      headers: {
        'Content-Type': image.mimeType,
        'Content-Disposition': `attachment; filename="${safeFileName}"`,
        'Content-Length': String(file.size),
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  }),
})

export default http
