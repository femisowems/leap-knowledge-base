'use client'

import { useEffect, useState, useRef } from 'react'

interface Heading {
  id: string
  text: string
  level: number
}

interface TableOfContentsProps {
  body: any[]
}

function extractHeadings(body: any[]): Heading[] {
  if (!body) return []
  return body
    .filter((b) => b._type === 'block' && ['h2', 'h3'].includes(b.style))
    .map((b) => ({
      id: b._key || b.children?.[0]?.text?.toLowerCase().replace(/\s+/g, '-') || '',
      text: b.children?.map((c: any) => c.text).join('') || '',
      level: b.style === 'h2' ? 2 : 3,
    }))
}

export function TableOfContents({ body }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('')
  const headings = extractHeadings(body)

  useEffect(() => {
    if (headings.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '0px 0px -70% 0px' }
    )
    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [headings.length])

  if (headings.length === 0) return null

  return (
    <aside className="hidden xl:block w-56 shrink-0 sticky top-20 self-start max-h-[calc(100vh-5rem)] overflow-y-auto">
      <p className="text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-[#8a7f70] mb-4">On this page</p>
      <nav className="space-y-1">
        {headings.map((h) => (
          <a
            key={h.id}
            href={`#${h.id}`}
            className={`block text-sm py-1 transition-all ${
              h.level === 3 ? 'pl-3' : ''
            } ${
              activeId === h.id
                ? 'text-brand-700 dark:text-brand-400 font-semibold'
                : 'text-stone-500 dark:text-[#a89f93] hover:text-stone-800 dark:hover:text-[#d6cec2]'
            }`}
          >
            {h.text}
          </a>
        ))}
      </nav>
    </aside>
  )
}
