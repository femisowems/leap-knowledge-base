'use client'

import { useSyncExternalStore } from 'react'
import { Icon } from './icons'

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

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // storage unavailable; theme still applies for this session
    }
    window.dispatchEvent(new Event('themechange'))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="w-9 h-9 flex items-center justify-center rounded-lg text-muted-2 hover:text-foreground hover:bg-fill transition-colors"
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
    </button>
  )
}
