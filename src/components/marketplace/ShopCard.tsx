import Link from 'next/link'
import { MapPin, Star, ShieldCheck } from 'lucide-react'
import type { Shop } from '@/types'

const SHOP_EMOJIS: Record<string, string> = {
  electronics: '📱', fashion: '👗', home: '🏡', food: '🍯',
  art: '🎨', beauty: '💄', wood: '🪵', livestock: '🐄',
  property: '🏘️', books: '📚',
}

interface ShopCardProps {
  shop: Shop & { product_count?: number; avg_rating?: number }
}

export default function ShopCard({ shop }: ShopCardProps) {
  const emoji = SHOP_EMOJIS[shop.category] ?? '🛍️'

  return (
    <Link href={`/shops/${shop.slug}`}>
      <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-4 text-center hover:border-green-500/30 hover:-translate-y-0.5 transition-all duration-200 w-44">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-2xl bg-green-600/10 border border-green-600/20 flex items-center justify-center text-3xl mx-auto mb-3">
          {shop.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shop.logo_url} alt={shop.name} className="w-full h-full object-cover rounded-2xl" />
          ) : emoji}
        </div>

        {/* Name */}
        <h3 className="font-body font-semibold text-[#eef4ee] text-sm line-clamp-1 mb-0.5">
          {shop.name}
        </h3>

        {/* Category */}
        <p className="text-[#607060] text-[11px] font-body capitalize mb-1.5">
          {shop.category}
        </p>

        {/* City */}
        {shop.city && (
          <p className="flex items-center justify-center gap-1 text-[11px] text-green-400 font-body mb-2">
            <MapPin className="w-2.5 h-2.5" />
            {shop.city.name}
          </p>
        )}

        {/* Rating + verified */}
        <div className="flex items-center justify-center gap-2">
          <div className="flex items-center gap-0.5 text-[11px] text-[#9aaa9a] font-body">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            {shop.avg_rating?.toFixed(1) ?? '4.8'}
          </div>
          {shop.is_verified && (
            <div className="flex items-center gap-0.5 text-teal-400 text-[11px] font-body">
              <ShieldCheck className="w-3 h-3" />
              Verified
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
