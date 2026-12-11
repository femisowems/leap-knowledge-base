import { client } from '@/sanity/lib/client';
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle';

async function getPosts() {
  try {
    const posts = await client.fetch(`
      *[_type == "post"] | order(_createdAt desc) [0...6] {
        _id,
        title,
        "slug": slug.current,
        "category": category->{ "slug": slug.current }
      }
    `);
    return posts;
  } catch (error) {
    console.error('Sanity fetch error:', error);
    return [];
  }
}

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-600/10 rounded-full blur-[120px]" />

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-32">
        <header className="mb-20 animate-fade-in">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
                <span className="text-white font-bold text-2xl">A</span>
              </div>
              <h2 className="text-sm font-semibold tracking-widest uppercase text-brand-700 dark:text-brand-400">
                Project Amber Fence
              </h2>
            </div>
            <ThemeToggle />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8">
            The Knowledge <br />
            <span className="gradient-text">Vault</span>
          </h1>
          
          <p className="max-w-2xl text-xl text-gray-600 dark:text-[#c9c0b2] leading-relaxed">
            Sample knowledge base built with Sanity + Next.js, populated with
            public information about LEAP Legal Software, plus demo ideas.
            Find what you need, fast.
          </p>

          <div className="mt-10 flex gap-4">
            <Link 
              href="/docs" 
              className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-600/20"
            >
              Browse Docs
            </Link>
            <Link 
              href="/studio" 
              className="px-8 py-4 bg-white dark:bg-[#1d1916] hover:bg-amber-50 dark:hover:bg-[#262019] border border-[#e7dfd2] dark:border-[#332c26] text-gray-700 dark:text-[#d6cec2] font-bold rounded-2xl transition-all hover:scale-105 active:scale-95"
            >
              Open Studio
            </Link>
          </div>
        </header>

        <div className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-700 dark:text-brand-500 mb-2">Latest Articles</h2>
          <p className="text-gray-500 dark:text-[#c9c0b2] text-sm">Dive into recently published guides and technical references.</p>
        </div>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.length > 0 ? (
            posts.map((post: any, index: number) => (
              <Link
                key={post._id}
                href={`/docs/${post.category?.slug ?? 'uncategorized'}/${post.slug}`}
                className="glass p-8 rounded-3xl group cursor-pointer transition-all hover:translate-y-[-8px] hover:shadow-2xl animate-fade-in block"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-48 rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 dark:from-brand-900/20 dark:to-brand-800/10 mb-4 flex items-center justify-center">
                  <span className="text-brand-700 dark:text-brand-400 group-hover:scale-110 transition-transform duration-500 opacity-20 group-hover:opacity-40 font-black text-6xl">
                    {post.title.charAt(0)}
                  </span>
                </div>
                {post.category?.slug && (
                  <span className="inline-block px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-500/[0.16] text-brand-800 dark:text-brand-300 text-[10px] font-bold uppercase tracking-widest mb-3 capitalize">
                    {post.category.slug.replace(/-/g, ' ')}
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 dark:text-[#c9c0b2] line-clamp-3 leading-relaxed">
                  {post.category?.slug
                    ? `Part of the ${post.category.slug.replace(/-/g, ' ')} collection — click to read the full article.`
                    : 'Discover how to leverage the full power of Amber Fence in your production environment.'}
                </p>
                <div className="mt-6 flex items-center gap-2 text-brand-700 dark:text-brand-400 font-semibold text-sm">
                  Read article
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))
          ) : (
            <>
              {/* Empty State / Placeholders */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass p-8 rounded-3xl opacity-50 border-dashed border-gray-300 dark:border-[#2e2822] animate-pulse">
                  <div className="h-48 rounded-2xl bg-gray-100 dark:bg-[#262019] mb-6" />
                  <div className="h-6 w-3/4 bg-gray-200 dark:bg-[#332c26] rounded mb-4" />
                  <div className="h-4 w-full bg-gray-100 dark:bg-[#262019] rounded mb-2" />
                  <div className="h-4 w-5/6 bg-gray-100 dark:bg-[#262019] rounded" />
                </div>
              ))}
              <div className="col-span-full mt-8 p-6 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-200 transition-all animate-fade-in">
                <p className="font-bold flex items-center gap-2">
                  <span className="text-xl">⚠️</span> 
                  Configuration Required
                </p>
                <p className="text-sm opacity-90 mt-2 leading-relaxed">
                  The dataset <strong>&quot;{process.env.NEXT_PUBLIC_SANITY_DATASET}&quot;</strong> could not be found or is not yet initialized. 
                  Please ensure your Sanity project is set up correctly and your environment variables are valid.
                </p>
                <div className="mt-4 flex gap-4">
                  <Link href="/studio" className="text-sm underline font-bold hover:text-brand-700">Go to Studio</Link>
                  <a href="https://www.sanity.io/docs/datasets" target="_blank" rel="noreferrer" className="text-sm underline font-bold hover:text-brand-700">Learn about Datasets</a>
                </div>
              </div>
            </>
          )}
        </section>
      </main>

      <footer className="relative z-10 py-12 border-t border-gray-100 dark:border-[#e7dfd2] dark:border-[#2a2521] text-center text-sm text-stone-500 dark:text-[#a89f93]">
        &copy; {new Date().getFullYear()} Project Amber Fence. Built with Next.js & Sanity.
      </footer>
    </div>
  );
}
