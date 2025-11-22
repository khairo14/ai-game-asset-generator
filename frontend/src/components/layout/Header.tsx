import { Bot, Sparkles } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export function Header() {
  return (
    <header className="bg-white border-b border-secondary-200 px-6 py-4 dark:bg-secondary-800 dark:border-secondary-700">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary-100 rounded-lg dark:bg-primary-900">
            <Bot className="h-6 w-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-secondary-900 dark:text-secondary-100">
              AI Asset Generator
            </h1>
            <p className="text-sm text-secondary-500 dark:text-secondary-400">
              Generate game assets with AI
            </p>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-yellow-500" />
            <span className="text-sm text-secondary-600 dark:text-secondary-300">
              Powered by Open Source AI
            </span>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
