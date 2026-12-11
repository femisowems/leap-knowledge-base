'use client'

import { useEffect, useState } from 'react'

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const article = document.querySelector('article')
      if (!article) return
      const { top, height } = article.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const scrolled = Math.max(0, -top)
      const total = height - windowHeight
      setProgress(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-white dark:bg-[#1d1916]">
      <div
        className="h-full bg-gradient-to-r from-brand-400 to-brand-600 transition-[width] duration-100 ease-out shadow-[0_0_10px_rgba(245,158,11,0.5)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
