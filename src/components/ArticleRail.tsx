'use client'

import { useState } from 'react'
import { Icon } from './icons'
import { TableOfContents } from './TableOfContents'

export function ArticleRail({
  title,
  plainText,
  body,
}: {
  title: string
  plainText: string
  body: unknown
}) {
  const [vote, setVote] = useState<'up' | 'down' | null>(null)
  const [copied, setCopied] = useState(false)

  const pageUrl = () =>
    typeof window !== 'undefined' ? window.location.href : ''

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(
        `# ${title}\n\n${pageUrl()}\n\n${plainText}`
      )
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  const askLinks = [
    {
      label: 'Ask ChatGPT',
      href: () =>
        `https://chatgpt.com/?q=${encodeURIComponent(`Read and summarise this article: ${pageUrl()}`)}`,
    },
    {
      label: 'Ask Claude',
      href: () =>
        `https://claude.ai/new?q=${encodeURIComponent(`Read and summarise this article: ${pageUrl()}`)}`,
    },
    {
      label: 'Ask Gemini',
      href: () =>
        `https://gemini.google.com/app?q=${encodeURIComponent(`Read and summarise this article: ${pageUrl()}`)}`,
    },
  ]

  return (
    <aside className="hidden xl:block w-[190px] shrink-0">
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto space-y-9 pb-4">
        <div>
          <h2 className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint mb-3">
            Is this helpful?
          </h2>
          {vote ? (
            <p className="text-[13px] text-muted-2">Thanks for the feedback.</p>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setVote('up')}
                aria-label="Yes, helpful"
                className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-muted-2 hover:border-line-strong hover:text-foreground transition-colors"
              >
                <Icon name="thumbsUp" size={14} />
              </button>
              <button
                type="button"
                onClick={() => setVote('down')}
                aria-label="Not helpful"
                className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-muted-2 hover:border-line-strong hover:text-foreground transition-colors"
              >
                <Icon name="thumbsDown" size={14} />
              </button>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint mb-2">
            AI Tools
          </h2>
          <button
            type="button"
            onClick={copyMarkdown}
            className="flex items-center gap-2 text-[13px] text-muted-2 hover:text-foreground transition-colors py-1"
          >
            <Icon name={copied ? 'check' : 'copy'} size={14} />
            {copied ? 'Copied' : 'Copy as Markdown'}
          </button>
          {askLinks.map((link) => (
            <a
              key={link.label}
              href="#"
              onClick={(e) => {
                e.preventDefault()
                window.open(link.href(), '_blank', 'noopener,noreferrer')
              }}
              className="flex items-center gap-2 text-[13px] text-muted-2 hover:text-foreground transition-colors py-1"
            >
              <Icon name="sparkles" size={14} />
              {link.label}
            </a>
          ))}
          <p className="mt-2 text-[11px] leading-relaxed text-faint">
            Copies a summary you can paste into your AI tool of choice.
          </p>
        </div>

        <TableOfContents body={body} />
      </div>
    </aside>
  )
}
