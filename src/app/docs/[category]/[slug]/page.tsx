import { client } from '@/sanity/lib/client'
import { PortableTextContent } from '@/components/PortableTextContent'
import { ReadingProgress } from '@/components/ReadingProgress'
import { TableOfContents } from '@/components/TableOfContents'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface ArticlePageProps {
  params: Promise<{ category: string; slug: string }>
}

async function getArticleWithSiblings(slug: string) {
  // Fetch current article + its category siblings for prev/next
  const article = await client.fetch(`
    *[_type == "post" && slug.current == $slug][0] {
      ...,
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
  `, { slug })
  return article
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await getArticleWithSiblings(slug)

  if (!article) return notFound()

  const wordCount = article.body ? JSON.stringify(article.body).split(/\s+/).length : 0
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  // Prev/Next from category siblings
  const siblings = article.category?.siblings ?? []
  const currentIndex = siblings.findIndex((s: any) => s.slug === article.slug)
  const prev = currentIndex > 0 ? siblings[currentIndex - 1] : null
  const next = currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null
  const categorySlug = article.category?.slug

  return (
    <>
      <ReadingProgress />

      <div className="flex gap-12">
        {/* Main content */}
        <article className="flex-1 min-w-0 animate-fade-in">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-[#a89f93] mb-12">
            <Link href="/docs" className="hover:text-brand-700 dark:hover:text-brand-500 transition-colors">Docs</Link>
            <span>/</span>
            {categorySlug && (
              <>
                <Link href={`/docs/${categorySlug}`} className="hover:text-brand-700 dark:hover:text-brand-500 transition-colors capitalize">
                  {article.category?.title}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-stone-600 dark:text-[#8a7f70] truncate max-w-[200px]">{article.title}</span>
          </nav>

          {/* Header */}
          <header className="mb-16">
            {categorySlug && (
              <Link
                href={`/docs/${categorySlug}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 text-brand-700 dark:text-brand-400 text-xs font-bold uppercase tracking-widest mb-6 hover:bg-brand-500/20 transition-colors"
              >
                {article.category?.title}
              </Link>
            )}
            <h1 className="text-5xl font-black mb-6 leading-tight">{article.title}</h1>
            <div className="flex items-center gap-6 text-sm text-stone-500 dark:text-[#a89f93] font-medium">
              <div className="flex items-center gap-2 text-brand-700 dark:text-brand-500">
                <span>⏱</span>
                {readingTime} min read
              </div>
              <div>Published {new Date(article._createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>
          </header>

          {/* Body */}
          <div className="docs-content">
            <PortableTextContent value={article.body} />
          </div>

          {/* Prev / Next */}
          <nav className="mt-24 pt-12 border-t border-[#e7dfd2] dark:border-[#2a2521] grid grid-cols-2 gap-4">
            {prev ? (
              <Link
                href={`/docs/${categorySlug}/${prev.slug}`}
                className="group flex flex-col gap-1 p-5 rounded-2xl border border-[#e7dfd2] dark:border-[#2a2521] hover:border-brand-500/20 hover:bg-brand-500/5 transition-all"
              >
                <span className="text-xs text-stone-500 dark:text-[#a89f93] font-bold uppercase tracking-widest group-hover:text-brand-700 dark:group-hover:text-brand-500 transition-colors">← Previous</span>
                <span className="font-semibold text-stone-700 dark:text-[#d6cec2] group-hover:text-stone-900 dark:group-hover:text-[#f5f0e8] transition-colors">{prev.title}</span>
              </Link>
            ) : <div />}

            {next ? (
              <Link
                href={`/docs/${categorySlug}/${next.slug}`}
                className="group flex flex-col gap-1 p-5 rounded-2xl border border-[#e7dfd2] dark:border-[#2a2521] hover:border-brand-500/20 hover:bg-brand-500/5 transition-all text-right ml-auto w-full"
              >
                <span className="text-xs text-stone-500 dark:text-[#a89f93] font-bold uppercase tracking-widest group-hover:text-brand-700 dark:group-hover:text-brand-500 transition-colors">Next →</span>
                <span className="font-semibold text-stone-700 dark:text-[#d6cec2] group-hover:text-stone-900 dark:group-hover:text-[#f5f0e8] transition-colors">{next.title}</span>
              </Link>
            ) : <div />}
          </nav>

          {/* Footer */}
          <footer className="mt-10 flex justify-between items-center text-sm text-stone-600 dark:text-[#8a7f70]">
            <div>Updated: {new Date(article._updatedAt).toLocaleDateString()}</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-700 dark:hover:text-brand-500 transition-colors">Edit this page</a>
              <a href="#" className="hover:text-brand-700 dark:hover:text-brand-500 transition-colors">Submit feedback</a>
            </div>
          </footer>
        </article>

        {/* Table of Contents */}
        <TableOfContents body={article.body} />
      </div>
    </>
  )
}
