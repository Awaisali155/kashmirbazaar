'use client'

import { X, Star, MapPin, ShoppingCart, MessageCircle, Heart, Share2 } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/hooks/useCart'
import { formatPrice, calcDiscount } from '@/lib/utils'
import { whatsappOrderURL } from '@/lib/whatsapp'
import type { Product } from '@/types'

interface ProductModalProps {
  product: Product
  onClose: () => void
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const discount = product.old_price ? calcDiscount(product.price, product.old_price) : 0
  const rating = product.avg_rating ?? 4.5

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#0f150f] border border-white/[0.10] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-xl bg-white/[0.07] flex items-center justify-center hover:bg-white/[0.12] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="h-64 md:h-full bg-white/[0.04] rounded-tl-2xl rounded-bl-2xl flex items-center justify-center overflow-hidden">
            {product.images?.[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="text-6xl">📦</div>
            )}
          </div>

          {/* Details */}
          <div className="p-6">
            {product.shop && (
              <p className="text-[11px] text-[#607060] font-body mb-1">🏪 {product.shop.name}</p>
            )}
            <h2 className="font-display text-xl font-bold text-[#eef4ee] mb-2 leading-snug">
              {product.name}
            </h2>

            <div className="flex items-center gap-2 mb-3">
              <div className="flex">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-[#607060]'}`} />
                ))}
              </div>
              <span className="text-[#607060] text-xs font-body">{rating.toFixed(1)}</span>
              {product.city && (
                <span className="flex items-center gap-0.5 text-green-400 text-xs font-body ml-auto">
                  <MapPin className="w-3 h-3" /> {product.city.name}
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-3 mb-3">
              <span className="font-display text-2xl font-bold text-green-400">{formatPrice(product.price)}</span>
              {product.old_price && (
                <>
                  <span className="text-[#607060] line-through text-sm font-body">{formatPrice(product.old_price)}</span>
                  <span className="bg-rose-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">-{discount}%</span>
                </>
              )}
            </div>

            {product.description && (
              <p className="text-[#9aaa9a] text-sm font-body mb-4 leading-relaxed line-clamp-3">
                {product.description}
              </p>
            )}

            {/* Qty */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm text-[#9aaa9a] font-body">Qty:</span>
              <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.07] rounded-full px-3 py-1">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="text-[#9aaa9a] hover:text-white">−</button>
                <span className="w-6 text-center text-sm font-body">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="text-[#9aaa9a] hover:text-white">+</button>
              </div>
            </div>

            <div className="flex gap-2 mb-3">
              <button
                onClick={() => { addItem(product, qty); onClose() }}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-full py-2.5 text-sm font-body font-medium transition-colors"
              >
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </button>
              {product.shop?.whatsapp && (
                <a
                  href={whatsappOrderURL(product, product.shop as any, qty)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ea952] text-white rounded-full px-4 py-2.5 text-sm font-body transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              )}
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-1.5 border border-white/10 hover:border-rose-500/30 text-[#9aaa9a] hover:text-rose-400 rounded-full py-2 text-xs font-body transition-colors">
                <Heart className="w-3.5 h-3.5" /> Wishlist
              </button>
              <button className="flex-1 flex items-center justify-center gap-1.5 border border-white/10 hover:border-green-500/30 text-[#9aaa9a] hover:text-green-400 rounded-full py-2 text-xs font-body transition-colors">
                <Share2 className="w-3.5 h-3.5" /> Share
              </button>
              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="flex-1 flex items-center justify-center border border-white/10 hover:border-green-500/30 text-[#9aaa9a] hover:text-green-400 rounded-full py-2 text-xs font-body transition-colors"
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
