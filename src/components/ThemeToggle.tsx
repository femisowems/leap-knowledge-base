'use client'

import { useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

function subscribe(onChange: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const onMedia = (e: MediaQueryListEvent) => {
    if (localStorage.getItem('theme')) return
    document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'
    onChange()
  }
  media.addEventListener('change', onMedia)
  window.addEventListener('themechange', onChange)
  return () => {
    media.removeEventListener('change', onMedia)
    window.removeEventListener('themechange', onChange)
  }
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function getServerSnapshot(): Theme {
  return 'light'
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const choose = (next: Theme) => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // storage unavailable; theme still applies for this session
    }
    window.dispatchEvent(new Event('themechange'))
  }

  const buttonClass = (value: Theme) =>
    `px-3 py-1.5 text-xs rounded-full transition-all ${
      theme === value
        ? 'bg-brand-500 text-white dark:text-[#1c1206] font-semibold shadow-sm shadow-brand-500/30'
        : 'text-stone-500 hover:text-stone-800 dark:text-[#c9c0b2] dark:hover:text-[#e8e0d2]'
    }`

  return (
    <div
      className="inline-flex items-center rounded-full border p-0.5"
      style={{ borderColor: 'var(--surface-border)', background: 'var(--surface)' }}
      role="group"
      aria-label="Color theme"
    >
      <button type="button" className={buttonClass('light')} onClick={() => choose('light')} aria-pressed={theme === 'light'}>
        Light
      </button>
      <button type="button" className={buttonClass('dark')} onClick={() => choose('dark')} aria-pressed={theme === 'dark'}>
        Dark
      </button>
    </div>
  )
}
