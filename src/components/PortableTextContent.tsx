import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { codeToHtml } from 'shiki'
import { CodeBlock } from './CodeBlock'

interface CodeProps {
  value: {
    code: string
    language?: string
    filename?: string
  }
}

async function HighlightedCode({ value }: CodeProps) {
  let html: string
  try {
    html = await codeToHtml(value.code, {
      lang: value.language || 'typescript',
      theme: 'github-dark',
    })
  } catch {
    html = await codeToHtml(value.code, { lang: 'text', theme: 'github-dark' })
  }

  return (
    <CodeBlock
      html={html}
      code={value.code}
      label={value.filename || value.language || 'code'}
    />
  )
}

const calloutLabels: Record<string, string> = {
  info: 'Note',
  warning: 'Warning',
  tip: 'Tip',
  danger: 'Important',
}

const components: PortableTextComponents = {
  types: {
    code: HighlightedCode,
    callout: ({ value }: { value: { type: string; text: string } }) => (
      <div className="my-8 rounded-2xl bg-fill-2 px-5 py-4">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-faint mb-1.5">
          {calloutLabels[value.type] || 'Note'}
        </p>
        <p className="text-[14.5px] leading-relaxed text-muted">{value.text}</p>
      </div>
    ),
  },
  block: {
    h2: ({ children, value }) => (
      <h2
        id={value._key}
        className="scroll-mt-24 text-[27px] font-bold tracking-tight mt-12 mb-4"
      >
        {children}
      </h2>
    ),
    h3: ({ children, value }) => (
      <h3
        id={value._key}
        className="scroll-mt-24 text-[20px] font-bold tracking-tight mt-9 mb-3"
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-[16px] font-bold tracking-tight mt-7 mb-2">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-line-strong pl-5 text-muted italic">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="mb-5 text-[15px] leading-[1.7] text-muted">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 mb-6 space-y-2 text-[15px] leading-[1.65] text-muted marker:text-faint">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[15px] leading-[1.65] text-muted marker:text-faint">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    code: ({ children }) => (
      <code className="rounded-md bg-fill px-1.5 py-0.5 font-mono text-[13px] text-foreground">
        {children}
      </code>
    ),
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.href?.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        className="font-medium text-foreground underline underline-offset-4 decoration-line-strong hover:decoration-foreground transition-colors"
      >
        {children}
      </a>
    ),
  },
}

export function PortableTextContent({ value }: { value: unknown }) {
  if (!Array.isArray(value)) return null
  return <PortableText value={value} components={components} />
}
