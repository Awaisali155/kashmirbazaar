'use client'

import { CATEGORIES } from '@/types'
import { cn } from '@/lib/utils'

interface CategoryBarProps {
  activeCategory: string | null
  onChange: (category: string | null) => void
}

export default function CategoryBar({ activeCategory, onChange }: CategoryBarProps) {
  return (
    <div className="bg-[#12181b] border-b border-white/[0.07] sticky top-14 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2.5">
          <button
            onClick={() => onChange(null)}
            className={cn(
              'shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all',
              activeCategory === null
                ? 'bg-green-600 text-white'
                : 'border border-white/10 text-gray-400 hover:border-green-500 hover:text-green-400'
            )}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => onChange(activeCategory === cat.value ? null : cat.value)}
              className={cn(
                'shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all',
                activeCategory === cat.value
                  ? 'bg-green-600 text-white'
                  : 'border border-white/10 text-gray-400 hover:border-green-500 hover:text-green-400'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
