'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from 'next-sanity'

const searchClient = createClient({
  projectId: '57codmsc',
  dataset: 'production',
  apiVersion: '2024-04-12',
  useCdn: true,
})

interface Article {
  _id: string
  title: string
  slug: string
  categorySlug: string
  categoryTitle: string
}

interface SearchPaletteProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchPalette({ isOpen, onClose }: SearchPaletteProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Article[]>([])
  const [allArticles, setAllArticles] = useState<Article[]>([])
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
      searchClient.fetch(`
        *[_type == "post"] | order(title asc) {
          _id, title,
          "slug": slug.current,
          "categorySlug": category->slug.current,
          "categoryTitle": category->title
        }
      `).then(setAllArticles)
    } else {
      setQuery('')
      setResults([])
      setSelected(0)
    }
  }, [isOpen])

  useEffect(() => {
    if (!query.trim()) { setResults(allArticles.slice(0, 6)); return }
    const q = query.toLowerCase()
    setResults(
      allArticles
        .filter((a) => a.title.toLowerCase().includes(q) || a.categoryTitle?.toLowerCase().includes(q))
        .slice(0, 8)
    )
    setSelected(0)
  }, [query, allArticles])

  const navigate = useCallback((article: Article) => {
    router.push(`/docs/${article.categorySlug}/${article.slug}`)
    onClose()
  }, [router, onClose])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isOpen) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown') setSelected((s) => Math.min(s + 1, results.length - 1))
      if (e.key === 'ArrowUp') setSelected((s) => Math.max(s - 1, 0))
      if (e.key === 'Enter' && results[selected]) navigate(results[selected])
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, results, selected, navigate, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-2xl mx-4 rounded-2xl overflow-hidden shadow-2xl border border-[#e7dfd2] dark:border-[#332c26]"
        style={{ background: 'var(--palette-bg)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#e7dfd2] dark:border-[#2a2521]">
          <span className="text-stone-500 dark:text-[#a89f93] text-lg">🔍</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="flex-1 bg-transparent text-stone-900 dark:text-[#f5f0e8] placeholder:text-stone-400 dark:placeholder-[#8a7f70] outline-none text-lg"
          />
          <kbd className="px-2 py-1 rounded-md bg-white dark:bg-[#262019] border border-[#e7dfd2] dark:border-[#3d342a] text-stone-500 dark:text-[#a89f93] text-xs font-mono">ESC</kbd>
        </div>

        {/* Results */}
        <ul className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-8 text-center text-stone-500 dark:text-[#a89f93] text-sm">No articles found</li>
          )}
          {results.map((article, i) => (
            <li key={article._id}>
              <button
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-4 transition-all ${
                  i === selected ? 'bg-brand-100 dark:bg-brand-500/[0.16] text-stone-900 dark:text-[#f5f0e8]' : 'text-stone-600 dark:text-[#c9c0b2] hover:bg-amber-50 dark:hover:bg-[#1d1916]'
                }`}
                onClick={() => navigate(article)}
                onMouseEnter={() => setSelected(i)}
              >
                <span className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-700 dark:text-brand-400 font-bold text-sm shrink-0">
                  {article.title.charAt(0)}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{article.title}</div>
                  {article.categoryTitle && (
                    <div className="text-xs text-stone-500 dark:text-[#a89f93] mt-0.5">{article.categoryTitle}</div>
                  )}
                </div>
                <span className="text-stone-600 dark:text-[#8a7f70] text-xs shrink-0">↵</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="px-5 py-2 border-t border-[#e7dfd2] dark:border-[#2a2521] flex gap-4 text-xs text-stone-600 dark:text-[#8a7f70]">
          <span><kbd className="font-mono">↑↓</kbd> navigate</span>
          <span><kbd className="font-mono">↵</kbd> open</span>
          <span><kbd className="font-mono">esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
