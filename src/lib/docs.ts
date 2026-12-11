import { client } from '@/sanity/lib/client'

export interface ArticleLink {
  _id: string
  title: string
  slug: string
}

export interface Category {
  _id: string
  title: string
  slug: string
  description?: string
  articles: ArticleLink[]
}

export async function getCategories(): Promise<Category[]> {
  try {
    return await client.fetch(`
      *[_type == "category"] | order(title asc) {
        _id,
        title,
        description,
        "slug": slug.current,
        "articles": *[_type == "post" && references(^._id)] | order(title asc) {
          _id,
          title,
          "slug": slug.current
        }
      }
    `)
  } catch (error) {
    console.error('Sanity fetch error:', error)
    return []
  }
}

export const isDemoCategory = (c: Category) => c.title.startsWith('Demo Ideas')
export const categoryLabel = (c: Category) =>
  c.title.replace(/^Demo Ideas:\s*/, '')
