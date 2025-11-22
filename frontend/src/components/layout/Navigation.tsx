import { Link, useLocation } from 'react-router-dom'
import { Home, Wand2, FolderOpen, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Generate', href: '/generate', icon: Wand2 },
  { name: 'Assets', href: '/assets', icon: FolderOpen },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Navigation() {
  const location = useLocation()

  return (
    <nav className="w-64 bg-white border-r border-secondary-200 p-4 dark:bg-secondary-800 dark:border-secondary-700">
      <div className="space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600 dark:bg-primary-900/50 dark:text-primary-300'
                  : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900 dark:text-secondary-300 dark:hover:bg-secondary-700 dark:hover:text-secondary-100'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </div>

      <div className="mt-8 p-4 bg-primary-50 rounded-lg dark:bg-primary-900/30">
        <h3 className="text-sm font-semibold text-primary-900 mb-2 dark:text-primary-100">
          Quick Stats
        </h3>
        <div className="space-y-1 text-xs text-primary-700 dark:text-primary-300">
          <div>Generated: 0 assets</div>
          <div>Storage: 0 MB used</div>
        </div>
      </div>
    </nav>
  )
}
