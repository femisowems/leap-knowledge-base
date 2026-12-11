'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Category } from '@/lib/docs'
import { categoryLabel, isDemoCategory } from '@/lib/docs'
import { Icon } from './icons'
import { SearchPalette } from './SearchPalette'
import { ThemeToggle } from './ThemeToggle'

function LogoTile({ size = 32 }: { size?: number }) {
  return (
    <span
      className="shrink-0 flex items-center justify-center bg-accent text-accent-fg font-extrabold"
      style={{ width: size, height: size, borderRadius: size * 0.25, fontSize: size * 0.47 }}
      aria-hidden="true"
    >
      L
    </span>
  )
}

function SidebarNav({
  categories,
  onNavigate,
}: {
  categories: Category[]
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const real = categories.filter((c) => !isDemoCategory(c))
  const demo = categories.filter(isDemoCategory)

  const group = (category: Category) => (
    <div key={category._id} className="mb-6">
      <Link
        href={`/docs/${category.slug}`}
        onClick={onNavigate}
        className={`block text-[10.5px] font-bold italic uppercase tracking-[0.1em] mb-1.5 px-2 transition-colors ${
          pathname === `/docs/${category.slug}` ? 'text-foreground' : 'text-faint hover:text-muted'
        }`}
      >
        {categoryLabel(category)}
      </Link>
      <ul>
        {category.articles.map((article) => {
          const href = `/docs/${category.slug}/${article.slug}`
          const active = pathname === href
          return (
            <li key={article._id}>
              <Link
                href={href}
                onClick={onNavigate}
                className={`block text-[13.5px] leading-snug py-[5px] pl-4 pr-2 border-l-2 transition-colors ${
                  active
                    ? 'border-accent text-foreground font-bold'
                    : 'border-transparent text-muted hover:text-foreground'
                }`}
              >
                {article.title}
              </Link>
            </li>
          )
        })}
        {category.articles.length === 0 && (
          <li className="pl-4 py-1 text-xs italic text-faint">No articles yet</li>
        )}
      </ul>
    </div>
  )

  return (
    <nav aria-label="Documentation">
      <Link
        href="/docs"
        onClick={onNavigate}
        className={`flex items-center gap-2 text-sm font-semibold rounded-lg px-2.5 py-2 mb-7 transition-colors ${
          pathname === '/docs' || pathname === '/'
            ? 'bg-fill text-foreground'
            : 'text-muted hover:text-foreground hover:bg-fill-2'
        }`}
      >
        <Icon name="bolt" size={15} />
        Docs Home
      </Link>
      {real.map(group)}
      {demo.length > 0 && (
        <>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-faint mt-9 mb-4 px-2">
            Demo Ideas
          </p>
          {demo.map(group)}
        </>
      )}
    </nav>
  )
}

export function ChromeShell({
  categories,
  children,
}: {
  categories: Category[]
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Breadcrumb from the current route, resolved against Sanity titles
  const parts = pathname.split('/').filter(Boolean)
  let breadcrumb: React.ReactNode = <span className="text-muted-2">Docs</span>
  if (parts[0] === 'docs' && parts[1]) {
    const category = categories.find((c) => c.slug === parts[1])
    const article = category?.articles.find((a) => a.slug === parts[2])
    breadcrumb = (
      <span className="flex items-center gap-1.5 min-w-0 text-[13px]">
        <Link href="/docs" className="text-muted-2 hover:text-foreground transition-colors shrink-0">
          Docs
        </Link>
        <span className="text-faint">›</span>
        {article && category ? (
          <>
            <Link
              href={`/docs/${category.slug}`}
              className="text-muted-2 hover:text-foreground transition-colors truncate"
            >
              {categoryLabel(category)}
            </Link>
            <span className="text-faint">›</span>
            <span className="font-bold text-foreground truncate">{article.title}</span>
          </>
        ) : (
          <span className="font-bold text-foreground truncate">
            {category ? categoryLabel(category) : 'Docs'}
          </span>
        )}
      </span>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-line">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
          <button
            type="button"
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-muted-2 hover:bg-fill"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <Icon name={mobileOpen ? 'x' : 'menu'} size={18} />
          </button>
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <LogoTile />
            <span className="leading-none">
              <span className="block font-bold text-[16px] tracking-tight">LEAP Knowledge Base</span>
              <span className="block text-[8.5px] font-semibold tracking-[0.18em] text-faint mt-[3px]">
                SAMPLE KNOWLEDGE BASE
              </span>
            </span>
          </Link>
          <span className="hidden md:block w-px h-7 bg-line mx-1" aria-hidden="true" />
          <div className="hidden md:block min-w-0">{breadcrumb}</div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3 shrink-0">
            <span
              className="hidden xl:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10.5px] font-bold tracking-[0.05em]"
              style={{ background: 'var(--pill-bg)', color: 'var(--pill-fg)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--pill-fg)' }} />
              SAMPLE · LEAP CONTENT
            </span>
            <Link
              href="/studio"
              className="hidden sm:inline-block text-[13px] font-semibold text-muted hover:text-foreground transition-colors px-1"
            >
              Open Studio
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-line bg-fill px-3 py-2 text-[13px] text-muted-2 hover:border-line-strong transition-colors"
              aria-label="Search articles"
            >
              <Icon name="search" size={15} />
              <span className="hidden sm:inline">Search…</span>
              <kbd className="hidden sm:inline-block text-[10px] font-mono bg-background border border-line rounded px-1 py-px">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Ask bar */}
      <div className="px-4 sm:px-6 pt-8 pb-2">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="mx-auto flex w-full max-w-[670px] h-14 items-center gap-3 rounded-[14px] border border-line bg-fill-2 px-4 text-left text-[14px] text-faint hover:border-line-strong transition-colors"
        >
          <Icon name="search" size={17} className="shrink-0" />
          <span className="flex-1 truncate">Ask anything… e.g. how does Matter AI work?</span>
          <kbd className="text-[10px] font-mono bg-background border border-line rounded px-1.5 py-0.5 shrink-0">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Body grid */}
      <div className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto py-8 pr-1">
              <SidebarNav categories={categories} />
            </div>
          </aside>
          <main className="min-w-0 py-8 pb-20">{children}</main>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="lg:hidden fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto bg-background border-r border-line p-5 pt-6">
            <SidebarNav categories={categories} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </>
      )}

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <Link href="/" className="flex items-center gap-2.5">
                <LogoTile />
                <span className="leading-none">
                  <span className="block font-bold text-[16px] tracking-tight">LEAP Knowledge Base</span>
                  <span className="block text-[8.5px] font-semibold tracking-[0.18em] text-faint mt-[3px]">
                    SAMPLE KNOWLEDGE BASE
                  </span>
                </span>
              </Link>
              <p className="mt-4 text-[13px] leading-relaxed text-muted-2 max-w-xs">
                Sample knowledge base built with Sanity + Next.js, populated with
                public information about LEAP Legal Software, plus demo ideas.
              </p>
            </div>
            {[
              { heading: 'LEAP Sample', items: categories.filter((c) => !isDemoCategory(c)) },
              { heading: 'Demo Ideas', items: categories.filter(isDemoCategory).slice(0, 3) },
              { heading: 'More Demo Ideas', items: categories.filter(isDemoCategory).slice(3) },
            ].map((col) => (
              <div key={col.heading}>
                <h3 className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint mb-3">
                  {col.heading}
                </h3>
                <ul className="space-y-2">
                  {col.items.map((c) => (
                    <li key={c._id}>
                      <Link
                        href={`/docs/${c.slug}`}
                        className="text-[13px] text-muted hover:text-foreground transition-colors"
                      >
                        {categoryLabel(c)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 pt-6 border-t border-line text-xs text-faint">
            © {new Date().getFullYear()} LEAP Knowledge Base · Sample knowledge base
          </p>
        </div>
      </footer>

      {/* Back to top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-accent text-accent-fg flex items-center justify-center"
        >
          <Icon name="arrowUp" size={17} />
        </button>
      )}

      <SearchPalette isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
