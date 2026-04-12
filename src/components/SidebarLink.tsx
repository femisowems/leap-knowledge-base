'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarLinkProps {
  href: string
  children: React.ReactNode
}

export function SidebarLink({ href, children }: SidebarLinkProps) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`block px-3 py-2 rounded-xl text-sm transition-all ${
        isActive
          ? 'bg-brand-500/10 text-brand-400 font-semibold border-l-2 border-brand-500 pl-[10px]'
          : 'text-gray-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      {children}
    </Link>
  )
}
