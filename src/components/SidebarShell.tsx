'use client'

import { useState, useEffect } from 'react'
import { SearchPalette } from './SearchPalette'

export function SidebarShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // ⌘K global shortcut
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  // Wire the search trigger button inside the sidebar
  useEffect(() => {
    const btn = document.getElementById('search-trigger')
    if (!btn) return
    const handler = () => setSearchOpen(true)
    btn.addEventListener('click', handler)
    return () => btn.removeEventListener('click', handler)
  })

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="xl:hidden fixed top-4 left-4 z-50 w-10 h-10 flex items-center justify-center rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-700 dark:text-brand-400"
        onClick={() => setMobileOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="xl:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed xl:sticky top-0 left-0 z-40
          w-72 h-screen overflow-y-auto p-8 pt-12
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full xl:translate-x-0'}
        `}
        style={{
          background: 'var(--sidebar-bg)',
          borderRight: '1px solid var(--sidebar-border)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {children}
      </aside>

      <SearchPalette isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
