import { client } from '@/sanity/lib/client'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

async function getCategoryData(slug: string) {
  return client.fetch(`
    *[_type == "category" && slug.current == $slug][0] {
      _id,
      title,
      description,
      "slug": slug.current,
      "articles": *[_type == "post" && references(^._id)] | order(title asc) {
        _id,
        title,
        "slug": slug.current,
        _createdAt,
        body
      }
    }
  `, { slug })
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params
  const category = await getCategoryData(categorySlug)

  if (!category) return notFound()

  return (
    <div className="animate-fade-in">
      <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-[#a89f93] mb-12">
        <Link href="/docs" className="hover:text-brand-700 dark:hover:text-brand-500 transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-stone-600 dark:text-[#8a7f70]">{category.title}</span>
      </nav>

      <header className="mb-16">
        <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-700 dark:text-brand-500 text-xs font-bold uppercase tracking-widest mb-6 inline-block">
          {category.articles.length} {category.articles.length === 1 ? 'Article' : 'Articles'}
        </span>
        <h1 className="text-5xl font-black mb-4">{category.title}</h1>
        {category.description && (
          <p className="text-xl text-stone-600 dark:text-[#c9c0b2] leading-relaxed max-w-2xl">{category.description}</p>
        )}
      </header>

      <div className="space-y-4">
        {category.articles.map((article: any, i: number) => {
          const wordCount = article.body ? JSON.stringify(article.body).split(/\s+/).length : 0
          const readingTime = Math.max(1, Math.ceil(wordCount / 200))
          return (
            <Link
              key={article._id}
              href={`/docs/${categorySlug}/${article.slug}`}
              className="flex items-center justify-between p-6 rounded-2xl border border-[#e7dfd2] dark:border-[#2a2521] bg-[#fffdf8] dark:bg-[#1c1815] hover:bg-brand-500/5 hover:border-brand-500/20 transition-all group"
            >
              <div className="flex items-center gap-5">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-700 dark:text-brand-400 font-black text-lg shrink-0 group-hover:bg-brand-500/20 transition-colors">
                  {i + 1}
                </div>
                <div>
                  <div className="font-semibold text-stone-800 dark:text-[#ede6da] group-hover:text-stone-900 dark:group-hover:text-[#f5f0e8] transition-colors">
                    {article.title}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-[#a89f93] mt-1">{readingTime} min read</div>
                </div>
              </div>
              <span className="text-brand-700 dark:text-brand-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
