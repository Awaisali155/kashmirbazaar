'use client'

import { AJK_DISTRICTS } from '@/types'
import { cn } from '@/lib/utils'
import { MapPin, X } from 'lucide-react'

interface CityFilterBarProps {
  activeCity: string | null
  onChange: (city: string | null) => void
}

export default function CityFilterBar({ activeCity, onChange }: CityFilterBarProps) {
  const activeCityName = activeCity
    ? AJK_DISTRICTS.flatMap((d) => d.cities).find(
        (c) => c.toLowerCase().replace(/\s+/g, '-') === activeCity
      )
    : null

  return (
    <div className="bg-[#181f18] border-b border-white/[0.07] sticky top-[88px] z-30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2.5">
          <span className="shrink-0 flex items-center gap-1.5 text-[#607060] text-xs font-body">
            <MapPin className="w-3.5 h-3.5 text-green-500" />
            AJK Cities:
          </span>

          <button
            onClick={() => onChange(null)}
            className={cn(
              'shrink-0 px-3 py-1 rounded-full text-xs font-body font-medium transition-all',
              activeCity === null
                ? 'bg-green-600/15 border border-green-500 text-green-400'
                : 'border border-white/10 text-[#9aaa9a] hover:border-green-500/50 hover:text-green-400'
            )}
          >
            All AJK
          </button>

          {AJK_DISTRICTS.map((district, di) => (
            <div key={district.name} className="flex items-center gap-2 shrink-0">
              {di > 0 && (
                <span className="text-[#607060] text-[10px] shrink-0">—</span>
              )}
              <span className="text-[#607060] text-[10px] shrink-0 font-body">
                {district.name}
              </span>
              {district.cities.map((city) => {
                const slug = city.toLowerCase().replace(/\s+/g, '-')
                return (
                  <button
                    key={city}
                    onClick={() => onChange(activeCity === slug ? null : slug)}
                    className={cn(
                      'shrink-0 px-3 py-1 rounded-full text-xs font-body font-medium transition-all',
                      activeCity === slug
                        ? 'bg-green-600/15 border border-green-500 text-green-400'
                        : 'border border-white/10 text-[#9aaa9a] hover:border-green-500/50 hover:text-green-400'
                    )}
                  >
                    {city}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Active city banner */}
      {activeCityName && (
        <div className="bg-green-600/10 border-t border-green-500/20 px-4 py-1.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <span className="text-green-400 text-xs font-body flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              Showing products from <strong>{activeCityName}</strong>
            </span>
            <button
              onClick={() => onChange(null)}
              className="text-green-500 hover:text-green-300 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
