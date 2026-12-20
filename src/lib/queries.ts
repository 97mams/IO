import { convexQuery } from '@convex-dev/react-query'
import { api } from 'convex/_generated/api'

/** Admin gallery: every image, whatever its processing status. */
export const imagesQuery = convexQuery(api.images.list, {})

/** Public portfolio: only the images already marked as approved. */
export const approvedImagesQuery = convexQuery(api.images.listApproved, {})
