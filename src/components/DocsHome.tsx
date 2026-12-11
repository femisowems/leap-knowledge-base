import Link from 'next/link'
import type { Category } from '@/lib/docs'
import { categoryLabel, getCategories, isDemoCategory } from '@/lib/docs'
import { Icon, categoryIcon } from './icons'

function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/docs/${category.slug}`}
      className="group relative block rounded-2xl border border-line bg-background p-5 transition-colors hover:border-line-strong"
    >
      <span className="absolute top-5 right-5 text-faint group-hover:text-muted transition-colors">
        <Icon name="arrowRight" size={16} />
      </span>
      <span className="flex items-center gap-3 pr-6">
        <span className="w-8 h-8 rounded-lg bg-fill flex items-center justify-center text-muted shrink-0">
          <Icon name={categoryIcon(category.slug)} size={16} />
        </span>
        <span className="font-semibold text-[15px] tracking-tight">
          {categoryLabel(category)}
        </span>
      </span>
      {category.description && (
        <span className="mt-3 block text-[13.5px] leading-relaxed text-muted-2 line-clamp-3">
          {category.description}
        </span>
      )}
      <span className="mt-3 block text-xs text-faint">
        {category.articles.length} {category.articles.length === 1 ? 'article' : 'articles'}
      </span>
    </Link>
  )
}

export async function DocsHome() {
  const categories = await getCategories()
  const real = categories.filter((c) => !isDemoCategory(c))
  const demo = categories.filter(isDemoCategory)
  const gettingStarted = real.find((c) => c.slug === 'getting-started-with-leap') ?? real[0]
  const firstArticles = gettingStarted?.articles.slice(0, 2) ?? []
  const marketingArticle = demo
    .flatMap((c) => c.articles.map((a) => ({ ...a, categorySlug: c.slug })))
    .find((a) => a.slug.startsWith('building-with-the-marketing-team'))

  return (
    <div className="animate-fade-in max-w-[980px]">
      {/* Hero */}
      <div className="grid gap-8 md:grid-cols-[1.25fr_1fr] md:gap-10 items-start">
        <div>
          <span
            className="flex items-center justify-center bg-accent text-accent-fg font-extrabold text-[21px] w-11 h-11 rounded-[10px] mb-5"
            aria-hidden="true"
          >
            L
          </span>
          <h1 className="text-[34px] sm:text-[40px] font-extrabold leading-[1.12] tracking-tight">
            LEAP Knowledge Base
            <br />
            Documentation
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-2 max-w-xl">
            Sample knowledge base built with Sanity + Next.js, populated with
            public information about LEAP Legal Software, plus demo ideas.
          </p>
        </div>

        <div className="rounded-2xl border border-line p-5">
          <h2 className="flex items-center gap-2 font-bold text-[15px]">
            <Icon name="rocket" size={17} />
            Getting Started
          </h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-2">
            Jump in with a step-by-step guide to the sample content.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {firstArticles.map((article, i) => (
              <Link
                key={article._id}
                href={`/docs/${gettingStarted.slug}/${article.slug}`}
                className="inline-flex items-center gap-2 rounded-[10px] border border-line bg-background px-3.5 h-10 text-[13px] font-semibold hover:border-line-strong transition-colors"
              >
                <Icon name={i === 0 ? 'book' : 'bolt'} size={15} />
                {i === 0 ? 'Introduction' : 'Quickstart'}
              </Link>
            ))}
          </div>
          {firstArticles[0] && (
            <Link
              href={`/docs/${gettingStarted.slug}/${firstArticles[0].slug}`}
              className="mt-4 inline-block text-sm font-bold hover:underline underline-offset-4"
            >
              Start the tutorial →
            </Link>
          )}
        </div>
      </div>

      {/* Real categories */}
      <h2 className="mt-14 mb-5 text-[21px] font-bold tracking-tight">Core Categories</h2>
      {real.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {real.map((c) => (
            <CategoryCard key={c._id} category={c} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-2">
          No categories found yet. Check the Sanity connection, or open the{' '}
          <Link href="/studio" className="font-semibold underline underline-offset-4">
            Studio
          </Link>{' '}
          to add content.
        </p>
      )}

      {/* Demo ideas */}
      {demo.length > 0 && (
        <>
          <h2 className="mt-14 mb-2 text-[21px] font-bold tracking-tight">Demo Ideas</h2>
          <p className="mb-5 text-sm text-muted-2">
            Concepts, not LEAP features — what a marketing site and knowledge base could do next.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {demo.map((c) => (
              <CategoryCard key={c._id} category={c} />
            ))}
          </div>
        </>
      )}

      {/* Feature panel */}
      <div className="mt-14 rounded-2xl bg-fill-2 p-6 sm:p-8">
        <h2 className="text-[19px] font-bold tracking-tight">
          Built With the Marketing Team in Mind
        </h2>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-2 max-w-2xl">
          Requests, staging previews and fast turnarounds — how a collaborative
          web workflow keeps marketing pages moving.
        </p>
        {marketingArticle && (
          <Link
            href={`/docs/${marketingArticle.categorySlug}/${marketingArticle.slug}`}
            className="mt-5 inline-block rounded-[10px] bg-accent text-accent-fg px-4 py-2.5 text-sm font-semibold"
          >
            Learn how it works
          </Link>
        )}
      </div>

      {/* Help banner */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-fill-2 px-6 py-5">
        <p className="font-bold text-[15px]">Need help getting started?</p>
        {firstArticles[0] && (
          <Link
            href={`/docs/${gettingStarted.slug}/${firstArticles[0].slug}`}
            className="text-sm font-bold hover:underline underline-offset-4"
          >
            Quickstart Guide →
          </Link>
        )}
      </div>
    </div>
  )
}
