'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import CategoryBar from '@/components/layout/CategoryBar'
import CityFilterBar from '@/components/marketplace/CityFilterBar'
import ProductGrid from '@/components/marketplace/ProductGrid'
import { useProducts } from '@/hooks/useProducts'
import type { ProductFilters } from '@/types'

export default function ProductsPage() {
  const [filters, setFilters] = useState<ProductFilters>({
    city: null,
    category: null,
    search: '',
    sort: 'newest',
  })

  const { products, loading } = useProducts(filters)

  const activeCityName = filters.city
    ? filters.city.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : null

  return (
    <>
      <Navbar onSearch={(q) => setFilters((f) => ({ ...f, search: q }))} />
      <CategoryBar activeCategory={filters.category} onChange={(c) => setFilters((f) => ({ ...f, category: c }))} />
      <CityFilterBar activeCity={filters.city} onChange={(c) => setFilters((f) => ({ ...f, city: c }))} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#eef4ee]">
              {filters.category
                ? filters.category.charAt(0).toUpperCase() + filters.category.slice(1)
                : 'All Products'}
              {activeCityName ? ` in ${activeCityName}` : ' in AJK'}
            </h1>
            {!loading && (
              <p className="text-[#607060] text-sm font-body mt-1">
                {products.length} product{products.length !== 1 ? 's' : ''} found
              </p>
            )}
          </div>

          <select
            value={filters.sort}
            onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as ProductFilters['sort'] }))}
            className="bg-white/[0.05] border border-white/[0.08] text-[#9aaa9a] rounded-full px-4 py-1.5 text-sm font-body focus:outline-none focus:border-green-500/50"
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price ↑</option>
            <option value="price-high">Price ↓</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <ProductGrid products={products} loading={loading} cityName={activeCityName} />
      </main>
    </>
  )
}
