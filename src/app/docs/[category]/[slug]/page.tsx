import { client } from '@/sanity/lib/client'
import { PortableTextContent } from '@/components/PortableTextContent'
import { ReadingProgress } from '@/components/ReadingProgress'
import { ArticleRail } from '@/components/ArticleRail'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface ArticlePageProps {
  params: Promise<{ category: string; slug: string }>
}

interface Block {
  _type?: string
  style?: string
  children?: { text?: string }[]
  text?: string
}

interface Article {
  title: string
  slug: string
  _createdAt: string
  _updatedAt: string
  body?: Block[]
  category?: {
    title: string
    slug: string
    siblings: { title: string; slug: string }[]
  }
}

async function getArticleWithSiblings(slug: string): Promise<Article | null> {
  return client.fetch(
    `
    *[_type == "post" && slug.current == $slug][0] {
      title,
      _createdAt,
      _updatedAt,
      body,
      "slug": slug.current,
      "category": category-> {
        title,
        "slug": slug.current,
        "siblings": *[_type == "post" && references(^._id)] | order(title asc) {
          title,
          "slug": slug.current
        }
      }
    }
  `,
    { slug }
  )
}

function plainText(body: Block[] | undefined): string {
  if (!body) return ''
  return body
    .map((b) => {
      if (b._type === 'block') return b.children?.map((c) => c.text ?? '').join('') ?? ''
      if (b._type === 'callout') return b.text ?? ''
      return ''
    })
    .filter(Boolean)
    .join('\n\n')
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await getArticleWithSiblings(slug)

  if (!article) return notFound()

  const text = plainText(article.body)
  const wordCount = text.split(/\s+/).filter(Boolean).length
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  // Lede: first normal paragraph, if it reads like an intro
  const firstParagraph = article.body?.find(
    (b) => b._type === 'block' && (!b.style || b.style === 'normal')
  )
  const lede = firstParagraph?.children?.map((c) => c.text ?? '').join('') ?? ''

  const siblings = article.category?.siblings ?? []
  const currentIndex = siblings.findIndex((s) => s.slug === article.slug)
  const prev = currentIndex > 0 ? siblings[currentIndex - 1] : null
  const next = currentIndex >= 0 && currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null
  const categorySlug = article.category?.slug
  const categoryLabel = article.category?.title.replace(/^Demo Ideas:\s*/, '')

  return (
    <>
      <ReadingProgress />

      <div className="flex gap-12 xl:gap-16">
        <article className="flex-1 min-w-0 max-w-[740px] animate-fade-in">
          <header className="mb-10">
            {categorySlug && (
              <Link
                href={`/docs/${categorySlug}`}
                className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint hover:text-muted transition-colors"
              >
                {article.category?.title.startsWith('Demo Ideas')
                  ? `Demo Ideas · ${categoryLabel}`
                  : categoryLabel}
              </Link>
            )}
            <h1 className="mt-3 text-[34px] sm:text-[40px] font-extrabold leading-[1.12] tracking-tight">
              {article.title}
            </h1>
            {lede && (
              <p className="mt-4 text-[17px] leading-relaxed text-muted-2">{lede}</p>
            )}
            <p className="mt-5 text-[13px] text-faint">
              {readingTime} min read · Published{' '}
              {new Date(article._createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </header>

          <div className="docs-content">
            <PortableTextContent value={article.body} />
          </div>

          {/* Prev / Next */}
          <nav className="mt-16 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prev ? (
              <Link
                href={`/docs/${categorySlug}/${prev.slug}`}
                className="group block rounded-2xl border border-line p-5 transition-colors hover:border-line-strong"
              >
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint">
                  ← Previous
                </span>
                <span className="mt-1.5 block font-bold text-[15px] tracking-tight">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next && (
              <Link
                href={`/docs/${categorySlug}/${next.slug}`}
                className="group block rounded-2xl border border-line p-5 text-right transition-colors hover:border-line-strong sm:col-start-2"
              >
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint">
                  Next →
                </span>
                <span className="mt-1.5 block font-bold text-[15px] tracking-tight">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>

          <footer className="mt-8 text-[13px] text-faint">
            Updated: {new Date(article._updatedAt).toLocaleDateString()}
          </footer>
        </article>

        <ArticleRail title={article.title} plainText={text} body={article.body} />
      </div>
    </>
  )
}
