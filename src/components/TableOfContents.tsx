'use client'

import { useEffect, useMemo, useState } from 'react'

interface Heading {
  id: string
  text: string
  level: number
}

interface Block {
  _type?: string
  _key?: string
  style?: string
  children?: { text?: string }[]
}

function extractHeadings(body: unknown): Heading[] {
  if (!Array.isArray(body)) return []
  return (body as Block[])
    .filter((b) => b._type === 'block' && (b.style === 'h2' || b.style === 'h3'))
    .map((b) => ({
      id: b._key || '',
      text: b.children?.map((c) => c.text ?? '').join('') || '',
      level: b.style === 'h2' ? 2 : 3,
    }))
    .filter((h) => h.id && h.text)
}

export function TableOfContents({ body }: { body: unknown }) {
  const [activeId, setActiveId] = useState<string>('')
  const headings = useMemo(() => extractHeadings(body), [body])

  useEffect(() => {
    if (headings.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-80px 0px -70% 0px' }
    )
    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <div>
      <h2 className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint mb-3">
        On this page
      </h2>
      <nav aria-label="On this page">
        {headings.map((h) => (
          <a
            key={h.id}
            href={`#${h.id}`}
            className={`block text-[13px] leading-snug py-[5px] border-l-2 transition-colors ${
              h.level === 3 ? 'pl-5' : 'pl-3'
            } ${
              activeId === h.id
                ? 'border-accent text-foreground font-bold'
                : 'border-transparent text-muted-2 hover:text-foreground'
            }`}
          >
            {h.text}
          </a>
        ))}
      </nav>
    </div>
  )
}
