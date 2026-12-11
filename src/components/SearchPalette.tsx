'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from 'next-sanity'
import { Icon } from './icons'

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
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative w-full max-w-2xl rounded-2xl overflow-hidden border border-line bg-background"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search articles"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
          <Icon name="search" size={18} className="text-faint shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="flex-1 min-w-0 bg-transparent text-foreground placeholder:text-faint outline-none text-base"
          />
          <kbd className="px-2 py-1 rounded-md bg-fill border border-line text-muted-2 text-xs font-mono">ESC</kbd>
        </div>

        <ul className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-8 text-center text-muted-2 text-sm">No articles found</li>
          )}
          {results.map((article, i) => (
            <li key={article._id}>
              <button
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-3 transition-colors ${
                  i === selected ? 'bg-fill text-foreground' : 'text-muted hover:bg-fill-2'
                }`}
                onClick={() => navigate(article)}
                onMouseEnter={() => setSelected(i)}
              >
                <span className="w-8 h-8 rounded-lg bg-fill flex items-center justify-center text-muted-2 shrink-0">
                  <Icon name="book" size={15} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-medium text-sm truncate">{article.title}</span>
                  {article.categoryTitle && (
                    <span className="block text-xs text-faint mt-0.5">{article.categoryTitle}</span>
                  )}
                </span>
                <span className="text-faint text-xs shrink-0">↵</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="px-5 py-2.5 border-t border-line flex gap-4 text-xs text-faint">
          <span><kbd className="font-mono">↑↓</kbd> navigate</span>
          <span><kbd className="font-mono">↵</kbd> open</span>
          <span><kbd className="font-mono">esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
