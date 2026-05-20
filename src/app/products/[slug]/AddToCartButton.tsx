'use client'

import { useState } from 'react'
import { ShoppingCart, MessageCircle } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { whatsappOrderURL } from '@/lib/whatsapp'
import type { Product } from '@/types'

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="text-sm text-[#9aaa9a] font-body">Quantity:</span>
        <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.07] rounded-full px-4 py-2">
          <button onClick={() => setQty(Math.max(1, qty - 1))} className="text-[#9aaa9a] hover:text-white font-body text-lg leading-none">−</button>
          <span className="w-8 text-center text-sm font-body text-[#eef4ee]">{qty}</span>
          <button onClick={() => setQty(qty + 1)} className="text-[#9aaa9a] hover:text-white font-body text-lg leading-none">+</button>
        </div>
      </div>

      <button
        onClick={() => addItem(product, qty)}
        className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-full py-3 font-body font-medium transition-colors"
      >
        <ShoppingCart className="w-4 h-4" />
        Add to Cart
      </button>

      {product.shop?.whatsapp && (
        <a
          href={whatsappOrderURL(product, product.shop as any, qty)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ea952] text-white rounded-full py-3 font-body font-medium transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Order via WhatsApp
        </a>
      )}
    </div>
  )
}
