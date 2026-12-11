import { client } from '@/sanity/lib/client'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Icon, categoryIcon } from '@/components/icons'

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

interface CategoryData {
  _id: string
  title: string
  description?: string
  slug: string
  articles: {
    _id: string
    title: string
    slug: string
    body?: unknown
  }[]
}

async function getCategoryData(slug: string): Promise<CategoryData | null> {
  return client.fetch(
    `
    *[_type == "category" && slug.current == $slug][0] {
      _id,
      title,
      description,
      "slug": slug.current,
      "articles": *[_type == "post" && references(^._id)] | order(title asc) {
        _id,
        title,
        "slug": slug.current,
        body
      }
    }
  `,
    { slug }
  )
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params
  const category = await getCategoryData(categorySlug)

  if (!category) return notFound()

  const label = category.title.replace(/^Demo Ideas:\s*/, '')
  const isDemo = category.title.startsWith('Demo Ideas')

  return (
    <div className="animate-fade-in max-w-[760px]">
      <header className="mb-10">
        <span className="w-11 h-11 rounded-[10px] bg-fill flex items-center justify-center text-muted mb-5">
          <Icon name={categoryIcon(category.slug)} size={20} />
        </span>
        {isDemo && (
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint mb-2">
            Demo Ideas
          </p>
        )}
        <h1 className="text-[34px] sm:text-[40px] font-extrabold leading-[1.12] tracking-tight">
          {label}
        </h1>
        {category.description && (
          <p className="mt-4 text-[17px] leading-relaxed text-muted-2">
            {category.description}
          </p>
        )}
        <p className="mt-4 text-[13px] text-faint">
          {category.articles.length}{' '}
          {category.articles.length === 1 ? 'article' : 'articles'}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {category.articles.map((article) => {
          const wordCount = article.body
            ? JSON.stringify(article.body).split(/\s+/).length
            : 0
          const readingTime = Math.max(1, Math.ceil(wordCount / 200))
          return (
            <Link
              key={article._id}
              href={`/docs/${categorySlug}/${article.slug}`}
              className="group relative block rounded-2xl border border-line bg-background p-5 transition-colors hover:border-line-strong"
            >
              <span className="absolute top-5 right-5 text-faint group-hover:text-muted transition-colors">
                <Icon name="arrowRight" size={16} />
              </span>
              <span className="flex items-start gap-3 pr-6">
                <span className="w-8 h-8 rounded-lg bg-fill flex items-center justify-center text-muted shrink-0">
                  <Icon name="book" size={15} />
                </span>
                <span className="font-semibold text-[15px] leading-snug tracking-tight">
                  {article.title}
                </span>
              </span>
              <span className="mt-3 block text-xs text-faint">{readingTime} min read</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
