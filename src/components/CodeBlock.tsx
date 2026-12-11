'use client'

import { useState } from 'react'
import { Icon } from './icons'

export function CodeBlock({
  html,
  code,
  label,
}: {
  html: string
  code: string
  label: string
}) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <div
      className="my-8 rounded-2xl overflow-hidden border border-[#252529]"
      style={{ background: 'var(--code-bg)' }}
    >
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#252529] bg-[#161618]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-2 text-xs font-mono text-[#a1a1aa] truncate">{label}</span>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy code"
          className="ml-auto shrink-0 text-[#a1a1aa] hover:text-white transition-colors"
        >
          <Icon name={copied ? 'check' : 'copy'} size={15} />
        </button>
      </div>
      <div
        className="px-5 py-4 overflow-x-auto text-[#e4e4e7]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
