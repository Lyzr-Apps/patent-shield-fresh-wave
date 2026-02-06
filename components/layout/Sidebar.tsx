'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  FiHome,
  FiAlertTriangle,
  FiSettings,
  FiBarChart2,
  FiShield
} from 'react-icons/fi'

interface NavItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  {
    name: 'Dashboard',
    href: '/',
    icon: FiHome,
  },
  {
    name: 'Threat Dashboard',
    href: '/threats',
    icon: FiAlertTriangle,
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: FiBarChart2,
  },
  {
    name: 'Configuration',
    href: '/configuration',
    icon: FiSettings,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-800">
        <FiShield className="w-8 h-8 text-blue-500" />
        <span className="ml-3 text-xl font-bold text-white">
          Patent Intel
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href))
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-500/10 text-blue-500'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="ml-3">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <div className="text-xs text-gray-500 text-center">
          Patent Threat Intelligence v1.0
        </div>
      </div>
    </aside>
  )
}
