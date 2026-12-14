type SeoOptions = {
  title: string
  description: string
  image?: string
}

export function seo({ title, description, image }: SeoOptions) {
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    ...(image ? [{ property: 'og:image', content: image }] : []),
  ]
}
