import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { SidebarLink } from './SidebarLink'
import { SidebarShell } from './SidebarShell'
import { ThemeToggle } from './ThemeToggle'

async function getSidebarData() {
  return client.fetch(`
    *[_type == "category"] | order(title asc) {
      _id,
      title,
      "slug": slug.current,
      "articles": *[_type == "post" && references(^._id)] | order(title asc) {
        _id,
        title,
        "slug": slug.current
      }
    }
  `)
}

export async function Sidebar() {
  const categories = await getSidebarData()

  return (
    <SidebarShell>
      {/* Logo */}
      <div className="mb-10 px-1">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center font-bold text-white shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform">
            A
          </div>
          <span className="font-black tracking-tight text-xl uppercase">Vault</span>
        </Link>
      </div>

      {/* Search trigger */}
      <button
        id="search-trigger"
        className="w-full flex items-center gap-3 px-3 py-2 mb-4 rounded-xl border border-[#e7dfd2] dark:border-[#332c26] bg-[#fffdf8] dark:bg-[#1d1916] text-stone-500 dark:text-[#a89f93] text-sm hover:border-brand-500/30 hover:text-stone-800 dark:hover:text-[#d6cec2] transition-all group"
      >
        <span>🔍</span>
        <span className="flex-1 text-left">Search...</span>
        <kbd className="text-xs bg-white dark:bg-[#262019] border border-[#e7dfd2] dark:border-[#3d342a] px-1.5 py-0.5 rounded font-mono group-hover:bg-brand-500/10 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">⌘K</kbd>
      </button>

      <div className="mb-8">
        <ThemeToggle />
      </div>

      {/* Docs home */}
      <div className="mb-8">
        <SidebarLink href="/docs">← All Docs</SidebarLink>
      </div>

      {/* Nav */}
      <nav className="space-y-8">
        {categories.map((category: any) => (
          <div key={category._id}>
            <Link
              href={`/docs/${category.slug}`}
              className="text-xs font-bold uppercase tracking-widest text-brand-700 dark:text-brand-500 mb-3 px-2 block hover:text-brand-700 dark:hover:text-brand-400 transition-colors"
            >
              {category.title}
            </Link>
            <ul className="space-y-0.5">
              {category.articles.map((article: any) => (
                <li key={article._id}>
                  <SidebarLink href={`/docs/${category.slug}/${article.slug}`}>
                    {article.title}
                  </SidebarLink>
                </li>
              ))}
              {category.articles.length === 0 && (
                <li className="px-3 py-2 text-xs italic text-stone-600 dark:text-[#8a7f70]">No articles yet</li>
              )}
            </ul>
          </div>
        ))}
      </nav>
    </SidebarShell>
  )
}
