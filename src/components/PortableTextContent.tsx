import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { codeToHtml } from 'shiki'

interface CodeProps {
  value: {
    code: string
    language?: string
    filename?: string
  }
}

async function HighlightedCode({ value }: CodeProps) {
  const html = await codeToHtml(value.code, {
    lang: value.language || 'typescript',
    theme: 'rose-pine-moon',
  })

  return (
    <div className="my-8 rounded-2xl overflow-hidden shadow-2xl border border-white/5 group">
      {value.filename && (
        <div className="bg-gray-900/50 px-4 py-2 text-xs font-mono text-gray-400 border-b border-white/5 flex justify-between items-center">
          <span>{value.filename}</span>
          <span className="opacity-0 group-hover:opacity-100 transition-opacity">
            {value.language}
          </span>
        </div>
      )}
      <div 
        className="p-6 overflow-x-auto bg-[#232136]" // Match rose-pine-moon bg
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
        info: 'bg-blue-500/10 border-blue-500/20 text-blue-200 shadow-blue-500/5',
        warning: 'bg-amber-500/10 border-amber-500/20 text-amber-200 shadow-amber-500/5',
        tip: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200 shadow-emerald-500/5',
        danger: 'bg-red-500/10 border-red-500/20 text-red-200 shadow-red-500/5',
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
    normal: ({ children }) => <p className="mb-6 leading-relaxed text-gray-400">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-400">{children}</ul>,
  },
}

export function PortableTextContent({ value }: { value: any }) {
  return <PortableText value={value} components={components} />
}
