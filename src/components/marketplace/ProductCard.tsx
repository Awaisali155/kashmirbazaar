'use client'

import Link from 'next/link'
import { Heart, ShoppingCart, MessageCircle, Star, MapPin } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { formatPrice, calcDiscount } from '@/lib/utils'
import { whatsappOrderURL } from '@/lib/whatsapp'
import type { Product } from '@/types'

const PRODUCT_EMOJIS: Record<string, string> = {
  electronics: '📱',
  fashion: '👗',
  home: '🏡',
  food: '🍯',
  art: '🎨',
  beauty: '💄',
  wood: '🪵',
  livestock: '🐄',
  property: '🏘️',
  books: '📚',
}

interface ProductCardProps {
  product: Product
  onQuickView?: (product: Product) => void
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useCart()
  const discount = product.old_price ? calcDiscount(product.price, product.old_price) : 0
  const emoji = PRODUCT_EMOJIS[product.category] ?? '📦'
  const rating = product.avg_rating ?? 4.5
  const reviewCount = product.review_count ?? 0

  return (
    <div className="group bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-green-500/30 hover:-translate-y-1 transition-all duration-300">
      {/* Image area */}
      <div className="relative h-[172px] bg-white/[0.03] overflow-hidden cursor-pointer" onClick={() => onQuickView?.(product)}>
        {product.images?.[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">
            {emoji}
          </div>
        )}

        {/* Top badges */}
        <div className="absolute top-2 left-2 flex gap-1">
          {discount > 0 && (
            <span className="bg-rose-500 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        <button className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-rose-500/80 transition-colors group/heart">
          <Heart className="w-3.5 h-3.5 text-white group-hover/heart:fill-white" />
        </button>

        {/* City badge */}
        {product.city && (
          <div className="absolute bottom-2 left-2 bg-green-600/80 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <MapPin className="w-2.5 h-2.5" />
            {product.city.name}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        {product.shop && (
          <p className="text-[11px] text-[#607060] font-body mb-0.5 flex items-center gap-1">
            🏪 {product.shop.name}
          </p>
        )}

        <Link href={`/products/${product.slug}`}>
          <h3 className="text-[14px] font-medium text-[#eef4ee] font-body line-clamp-2 leading-snug mb-1.5 hover:text-green-400 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-3 h-3 ${s <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-[#607060]'}`}
              />
            ))}
          </div>
          <span className="text-[11px] text-[#607060] font-body">
            {rating.toFixed(1)}
            {reviewCount > 0 && ` (${reviewCount})`}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-[15px] font-semibold text-green-400 font-body">
            {formatPrice(product.price)}
          </span>
          {product.old_price && (
            <span className="text-[12px] text-[#607060] line-through font-body">
              {formatPrice(product.old_price)}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => addItem(product)}
            className="flex-1 flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white rounded-full py-1.5 text-[12px] font-medium font-body transition-colors"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to Cart
          </button>
          {product.shop?.whatsapp && (
            <a
              href={whatsappOrderURL(product, product.shop as any, 1)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 shrink-0 flex items-center justify-center bg-[#25D366] hover:bg-[#1ea952] rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-white" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
