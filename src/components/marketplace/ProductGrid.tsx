'use client'

import { useState } from 'react'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import type { Product } from '@/types'

interface ProductGridProps {
  products: Product[]
  loading?: boolean
  cityName?: string | null
}

export default function ProductGrid({ products, loading, cityName }: ProductGridProps) {
  const [modalProduct, setModalProduct] = useState<Product | null>(null)

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden animate-pulse">
            <div className="h-[172px] bg-white/[0.06]" />
            <div className="p-3 space-y-2">
              <div className="h-3 bg-white/[0.06] rounded w-2/3" />
              <div className="h-4 bg-white/[0.06] rounded" />
              <div className="h-3 bg-white/[0.06] rounded w-1/2" />
              <div className="h-8 bg-white/[0.06] rounded-full" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-5xl mb-4">🏔️</div>
        <h3 className="font-display text-lg text-[#eef4ee] mb-2">No products found</h3>
        <p className="text-[#607060] text-sm font-body">
          {cityName
            ? `No products listed in ${cityName} yet. Be the first seller!`
            : 'No products match your search. Try different filters.'}
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={setModalProduct}
          />
        ))}
      </div>

      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}
    </>
  )
}
