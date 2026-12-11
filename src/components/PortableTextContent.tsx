import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { codeToHtml } from 'shiki'

interface CodeProps {
  value: {
    code: string
    language?: string
    filename?: string
  }
}

// Light syntax theme matching the approved mockup palette
const amberLightTheme = {
  name: 'amber-light',
  type: 'light' as const,
  colors: {
    'editor.background': '#fffdf8',
    'editor.foreground': '#1c1917',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#a8a29e', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control'], settings: { foreground: '#b45309' } },
    { scope: ['string', 'string.quoted'], settings: { foreground: '#15803d' } },
    { scope: ['entity.name.function', 'support.function', 'variable.function'], settings: { foreground: '#1d4ed8' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'], settings: { foreground: '#92400e' } },
    { scope: ['constant.numeric', 'constant.language', 'support.constant'], settings: { foreground: '#b45309' } },
    { scope: ['variable', 'variable.other', 'meta.definition.variable'], settings: { foreground: '#1c1917' } },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: '#57534e' } },
  ],
}

async function HighlightedCode({ value }: CodeProps) {
  const html = await codeToHtml(value.code, {
    lang: value.language || 'typescript',
    themes: { light: amberLightTheme, dark: 'rose-pine-moon' },
    defaultColor: false,
  })

  return (
    <div className="my-8 rounded-2xl overflow-hidden shadow-2xl border border-[#e7dfd2] dark:border-[#2a2521] group">
      {value.filename && (
        <div className="bg-[#faf7f1] dark:bg-[#171412] px-4 py-2 text-xs font-mono text-stone-600 dark:text-[#c9c0b2] border-b border-[#e7dfd2] dark:border-[#2a2521] flex justify-between items-center">
          <span>{value.filename}</span>
          <span className="opacity-0 group-hover:opacity-100 transition-opacity">
            {value.language}
          </span>
        </div>
      )}
      <div
        className="p-6 overflow-x-auto"
        style={{ background: 'var(--code-bg)' }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

const components: PortableTextComponents = {
  types: {
    code: HighlightedCode,
    callout: ({ value }: { value: { type: string; text: string } }) => {
      const styles = {
        info: 'bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-200 shadow-blue-500/5',
        warning: 'bg-[#fffbeb] border-l-4 border-l-brand-500 border-amber-200 text-amber-900 dark:bg-amber-500/10 dark:border-amber-500/20 dark:text-amber-200 shadow-amber-500/5',
        tip: 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-200 shadow-emerald-500/5',
        danger: 'bg-red-50 border-red-200 text-red-900 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-200 shadow-red-500/5',
      }
      const type = value.type as keyof typeof styles
      
      return (
        <div className={`p-6 my-8 rounded-2xl border glass animate-fade-in ${styles[type] || styles.info}`}>
          <div className="flex items-start gap-3">
            <span className="text-xl">
              {type === 'info' && 'ⓘ'}
              {type === 'warning' && '⚠'}
              {type === 'tip' && '💡'}
              {type === 'danger' && '🛑'}
            </span>
            <p className="leading-relaxed opacity-90">{value.text}</p>
          </div>
        </div>
      )
    },
  },
  block: {
    h2: ({ children }) => <h2 className="text-3xl font-bold mt-12 mb-6 gradient-text">{children}</h2>,
    h3: ({ children }) => <h3 className="text-2xl font-bold mt-8 mb-4">{children}</h3>,
    normal: ({ children }) => <p className="mb-6 leading-relaxed text-stone-700 dark:text-[#c9c0b2]">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-6 mb-6 space-y-2 text-stone-700 dark:text-[#c9c0b2]">{children}</ul>,
  },
}

export function PortableTextContent({ value }: { value: any }) {
  return <PortableText value={value} components={components} />
}
