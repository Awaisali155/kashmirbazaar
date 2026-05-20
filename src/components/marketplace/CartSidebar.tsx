'use client'

import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'

interface CartSidebarProps {
  open: boolean
  onClose: () => void
}

export default function CartSidebar({ open, onClose }: CartSidebarProps) {
  const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart()

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-[#0f150f] border-l border-white/[0.07] z-50 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.07]">
          <h2 className="font-display text-lg font-bold text-[#eef4ee]">
            Cart ({items.length})
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-white/[0.07] flex items-center justify-center hover:bg-white/[0.12] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-12 h-12 text-[#607060] mb-3" />
              <p className="font-body text-[#9aaa9a]">Your cart is empty</p>
              <button
                onClick={onClose}
                className="mt-4 text-green-400 text-sm font-body hover:text-green-300"
              >
                Continue shopping →
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="flex gap-3 bg-white/[0.04] border border-white/[0.07] rounded-xl p-3">
                <div className="w-16 h-16 rounded-lg bg-white/[0.05] flex items-center justify-center text-2xl shrink-0 overflow-hidden">
                  {item.product.images?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover rounded-lg" />
                  ) : '📦'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-body font-medium text-[#eef4ee] line-clamp-2 mb-1">
                    {item.product.name}
                  </p>
                  <p className="text-green-400 text-sm font-body font-semibold mb-2">
                    {formatPrice(item.product.price)}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-full bg-white/[0.07] flex items-center justify-center hover:bg-white/[0.12] transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-body w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-6 h-6 rounded-full bg-white/[0.07] flex items-center justify-center hover:bg-white/[0.12] transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="ml-auto w-6 h-6 rounded-full bg-rose-500/10 flex items-center justify-center hover:bg-rose-500/20 transition-colors"
                    >
                      <Trash2 className="w-3 h-3 text-rose-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-white/[0.07] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[#9aaa9a] font-body text-sm">Total</span>
              <span className="font-display text-lg font-bold text-green-400">
                {formatPrice(totalPrice())}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={onClose}
              className="block w-full bg-green-600 hover:bg-green-700 text-white text-center rounded-full py-3 font-body font-medium transition-colors"
            >
              Checkout
            </Link>
            <button
              onClick={clearCart}
              className="block w-full border border-white/10 hover:border-rose-500/30 text-[#9aaa9a] hover:text-rose-400 text-center rounded-full py-2 font-body text-sm transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  )
}
