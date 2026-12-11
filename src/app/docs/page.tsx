import Link from 'next/link'
import { client } from '@/sanity/lib/client'

async function getStats() {
  const categories = await client.fetch(`count(*[_type == "category"])`)
  const articles = await client.fetch(`count(*[_type == "post"])`)
  return { categories, articles }
}

export default async function DocsLanding() {
  const { categories, articles } = await getStats()

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-700 dark:text-brand-500 text-xs font-bold uppercase tracking-widest">
          Knowledge Base
        </span>
      </div>
      
      <h1 className="text-5xl font-black mb-8 leading-tight">
        Welcome to the <br />
        <span className="gradient-text">Knowledge Vault</span>
      </h1>
      
      <p className="text-xl text-stone-600 dark:text-[#c9c0b2] mb-12 leading-relaxed max-w-2xl">
        Explore our comprehensive documentation Hub. From architectural overviews 
        to technical deep-dives, find everything you need to build with confidence.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass p-8 rounded-3xl group">
          <div className="text-4xl font-black mb-2 text-brand-700 dark:text-brand-500">{categories}</div>
          <div className="text-sm font-bold uppercase tracking-widest opacity-50 mb-4">Categories</div>
          <p className="text-sm text-stone-500 dark:text-[#a89f93]">Structured documentation across multiple domains.</p>
        </div>
        <div className="glass p-8 rounded-3xl group">
          <div className="text-4xl font-black mb-2 text-brand-700 dark:text-brand-500">{articles}</div>
          <div className="text-sm font-bold uppercase tracking-widest opacity-50 mb-4">Articles</div>
          <p className="text-sm text-stone-500 dark:text-[#a89f93]">Deep-dives into specific features and workflows.</p>
        </div>
      </div>

      <div className="mt-20 p-12 rounded-[2rem] bg-gradient-to-br from-brand-600/20 to-transparent border border-brand-500/10 relative overflow-hidden group">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4">Getting Started?</h3>
          <p className="text-stone-600 dark:text-[#c9c0b2] mb-8 max-w-lg">
            New here? Check out our quickstart guides in the sidebar to get up and running 
            in less than 5 minutes.
          </p>
          <Link href="/docs/getting-started/installation-guide" className="inline-flex gap-2 text-brand-700 dark:text-brand-400 font-bold group-hover:translate-x-1 transition-transform hover:text-brand-800 dark:hover:text-brand-300">
            Browse Getting Started <span>→</span>
          </Link>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  )
}
