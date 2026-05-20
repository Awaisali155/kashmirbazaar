'use client'

import { useState, useRef } from 'react'
import Navbar from '@/components/layout/Navbar'
import CategoryBar from '@/components/layout/CategoryBar'
import CityFilterBar from '@/components/marketplace/CityFilterBar'
import HeroBanner from '@/components/marketplace/HeroBanner'
import TrustBar from '@/components/marketplace/TrustBar'
import PromoBanners from '@/components/marketplace/PromoBanners'
import ShopsRow from '@/components/marketplace/ShopsRow'
import ProductGrid from '@/components/marketplace/ProductGrid'
import SellerCTA from '@/components/marketplace/SellerCTA'
import { useProducts } from '@/hooks/useProducts'
import type { ProductFilters } from '@/types'

export default function HomePage() {
  const productsSectionRef = useRef<HTMLDivElement>(null)

  const [filters, setFilters] = useState<ProductFilters>({
    city: null,
    category: null,
    search: '',
    sort: 'newest',
  })

  const { products, loading } = useProducts(filters)

  const handleCityChange = (city: string | null) => {
    setFilters((f) => ({ ...f, city }))
    productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleCategoryChange = (category: string | null) => {
    setFilters((f) => ({ ...f, category }))
    productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const activeCityName = filters.city
    ? filters.city.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : null

  return (
    <>
      <Navbar onSearch={(q) => setFilters((f) => ({ ...f, search: q }))} />
      <CategoryBar activeCategory={filters.category} onChange={handleCategoryChange} />
      <CityFilterBar activeCity={filters.city} onChange={handleCityChange} />

      <main>
        <HeroBanner />
        <TrustBar />
        <PromoBanners />
        <ShopsRow />

        {/* Products section */}
        <section ref={productsSectionRef} className="py-8" id="products">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display text-xl font-bold text-[#eef4ee]">
                  {filters.category
                    ? filters.category.charAt(0).toUpperCase() + filters.category.slice(1)
                    : 'All Products'}
                </h2>
                {(filters.city || filters.category || filters.search) && !loading && (
                  <p className="text-[#607060] text-sm font-body mt-0.5">
                    {products.length} product{products.length !== 1 ? 's' : ''}
                    {activeCityName ? ` in ${activeCityName}` : ''}
                  </p>
                )}
              </div>

              <select
                value={filters.sort}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, sort: e.target.value as ProductFilters['sort'] }))
                }
                className="bg-white/[0.05] border border-white/[0.08] text-[#9aaa9a] rounded-full px-4 py-1.5 text-sm font-body focus:outline-none focus:border-green-500/50"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price ↑</option>
                <option value="price-high">Price ↓</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            <ProductGrid products={products} loading={loading} cityName={activeCityName} />
          </div>
        </section>

        <SellerCTA />
      </main>
    </>
  )
}
