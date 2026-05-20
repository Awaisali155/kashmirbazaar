'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Product, ProductFilters } from '@/types'

const MOCK_PRODUCTS: Product[] = [
  { id: '1', shop_id: 's1', name: 'Organic Wild Honey — Bagh Hills', slug: 'organic-wild-honey-bagh', description: 'Pure wild honey collected from the forests of Bagh, Azad Kashmir. 100% natural, no additives.', price: 1800, old_price: 2400, category: 'food', city_id: 'c1', images: [], attributes: { Weight: '1 kg', Type: 'Wild Honey' }, tags: ['organic', 'honey', 'bagh'], is_available: true, is_featured: true, created_at: '', shop: { id: 's1', owner_id: 'o1', name: 'Bagh Organics', slug: 'bagh-organics', description: null, city_id: 'c1', category: 'food', logo_url: null, whatsapp: '+923001234567', is_verified: true, is_active: true, created_at: '' }, city: { id: 'c1', name: 'Bagh', district: 'Bagh', slug: 'bagh' }, avg_rating: 4.9, review_count: 87 },
  { id: '2', shop_id: 's2', name: 'Handcrafted Walnut Wood Box', slug: 'walnut-wood-box-rawalakot', description: 'Beautifully carved walnut wood box made by skilled artisans of Rawalakot. Perfect for gifting.', price: 3500, old_price: 4500, category: 'wood', city_id: 'c2', images: [], attributes: { Material: 'Walnut Wood', Size: '20×15 cm' }, tags: ['woodwork', 'handmade', 'walnut'], is_available: true, is_featured: false, created_at: '', shop: { id: 's2', owner_id: 'o2', name: 'Rawalakot Woodcraft', slug: 'rawalakot-woodcraft', description: null, city_id: 'c2', category: 'wood', logo_url: null, whatsapp: '+923009876543', is_verified: true, is_active: true, created_at: '' }, city: { id: 'c2', name: 'Rawalakot', district: 'Poonch', slug: 'rawalakot' }, avg_rating: 4.7, review_count: 43 },
  { id: '3', shop_id: 's3', name: 'AJK Pashmina Shawl — Hand Embroidered', slug: 'pashmina-shawl-mirpur', description: 'Luxurious pashmina shawl with traditional AJK embroidery patterns. Warm and elegant.', price: 5500, old_price: null, category: 'fashion', city_id: 'c3', images: [], attributes: { Material: 'Pashmina', Size: '200×70 cm' }, tags: ['pashmina', 'shawl', 'embroidery'], is_available: true, is_featured: true, created_at: '', shop: { id: 's3', owner_id: 'o3', name: 'Mirpur Fashion House', slug: 'mirpur-fashion-house', description: null, city_id: 'c3', category: 'fashion', logo_url: null, whatsapp: '+923331234567', is_verified: false, is_active: true, created_at: '' }, city: { id: 'c3', name: 'Mirpur', district: 'Mirpur', slug: 'mirpur' }, avg_rating: 4.8, review_count: 62 },
  { id: '4', shop_id: 's4', name: 'Desi Ghee — Pure Buffalo Milk', slug: 'desi-ghee-muzaffarabad', description: 'Pure desi ghee made from fresh buffalo milk in Muzaffarabad valleys. Traditional method churned.', price: 2200, old_price: 2800, category: 'food', city_id: 'c4', images: [], attributes: { Weight: '1 kg', Type: 'Buffalo Ghee' }, tags: ['ghee', 'desi', 'organic'], is_available: true, is_featured: false, created_at: '', shop: { id: 's4', owner_id: 'o4', name: 'Valley Dairy AJK', slug: 'valley-dairy-ajk', description: null, city_id: 'c4', category: 'food', logo_url: null, whatsapp: '+923451234567', is_verified: true, is_active: true, created_at: '' }, city: { id: 'c4', name: 'Muzaffarabad', district: 'Muzaffarabad', slug: 'muzaffarabad' }, avg_rating: 4.6, review_count: 34 },
  { id: '5', shop_id: 's5', name: 'Samsung Galaxy A15 — Sealed Box', slug: 'samsung-galaxy-a15-kotli', description: 'Brand new sealed Samsung Galaxy A15. Official warranty. Best price in Kotli.', price: 42000, old_price: 47000, category: 'electronics', city_id: 'c5', images: [], attributes: { Brand: 'Samsung', Model: 'Galaxy A15', Storage: '128GB' }, tags: ['samsung', 'smartphone', 'android'], is_available: true, is_featured: false, created_at: '', shop: { id: 's5', owner_id: 'o5', name: 'Kotli Mobile Store', slug: 'kotli-mobile-store', description: null, city_id: 'c5', category: 'electronics', logo_url: null, whatsapp: '+923561234567', is_verified: false, is_active: true, created_at: '' }, city: { id: 'c5', name: 'Kotli', district: 'Kotli', slug: 'kotli' }, avg_rating: 4.5, review_count: 19 },
  { id: '6', shop_id: 's6', name: 'Traditional Kashmiri Pottery Set', slug: 'kashmiri-pottery-bagh', description: 'Set of 6 hand-painted Kashmiri pottery pieces. Unique traditional designs from Bagh.', price: 2800, old_price: null, category: 'art', city_id: 'c1', images: [], attributes: { Pieces: '6', Material: 'Clay' }, tags: ['pottery', 'art', 'handmade'], is_available: true, is_featured: true, created_at: '', shop: { id: 's6', owner_id: 'o6', name: 'AJK Art Gallery', slug: 'ajk-art-gallery', description: null, city_id: 'c1', category: 'art', logo_url: null, whatsapp: '+923671234567', is_verified: true, is_active: true, created_at: '' }, city: { id: 'c1', name: 'Bagh', district: 'Bagh', slug: 'bagh' }, avg_rating: 5.0, review_count: 28 },
  { id: '7', shop_id: 's7', name: 'Mountain Herbs Mix — 5 Variety Pack', slug: 'mountain-herbs-neelum', description: 'Fresh dried herbs from Neelum Valley: thyme, sage, mint, oregano, and rosemary. Medicinal quality.', price: 950, old_price: 1200, category: 'food', city_id: 'c6', images: [], attributes: { Varieties: '5', Weight: '250g total' }, tags: ['herbs', 'neelum', 'organic', 'medicinal'], is_available: true, is_featured: false, created_at: '', shop: { id: 's7', owner_id: 'o7', name: 'Neelum Valley Naturals', slug: 'neelum-valley-naturals', description: null, city_id: 'c6', category: 'food', logo_url: null, whatsapp: '+923781234567', is_verified: true, is_active: true, created_at: '' }, city: { id: 'c6', name: 'Athmuqam', district: 'Neelum', slug: 'athmuqam' }, avg_rating: 4.9, review_count: 55 },
  { id: '8', shop_id: 's8', name: 'Handmade Woolen Carpet — 4×6 ft', slug: 'woolen-carpet-rawalakot', description: 'Handwoven woolen carpet with traditional Kashmiri geometric patterns. Warm and durable.', price: 8500, old_price: 11000, category: 'home', city_id: 'c2', images: [], attributes: { Size: '4×6 ft', Material: 'Pure Wool' }, tags: ['carpet', 'wool', 'handmade', 'home'], is_available: true, is_featured: false, created_at: '', shop: { id: 's8', owner_id: 'o8', name: 'Poonch Home Decor', slug: 'poonch-home-decor', description: null, city_id: 'c2', category: 'home', logo_url: null, whatsapp: '+923891234567', is_verified: false, is_active: true, created_at: '' }, city: { id: 'c2', name: 'Rawalakot', district: 'Poonch', slug: 'rawalakot' }, avg_rating: 4.7, review_count: 31 },
  { id: '9', shop_id: 's9', name: 'AJK Natural Skin Cream — Rose & Almond', slug: 'natural-skin-cream-mirpur', description: 'Handmade natural skin cream with rose water and almond oil. Free from chemicals.', price: 650, old_price: 850, category: 'beauty', city_id: 'c3', images: [], attributes: { Volume: '100ml', Type: 'Moisturizer' }, tags: ['skincare', 'natural', 'beauty'], is_available: true, is_featured: false, created_at: '', shop: { id: 's9', owner_id: 'o9', name: 'AJK Beauty Store', slug: 'ajk-beauty-store', description: null, city_id: 'c3', category: 'beauty', logo_url: null, whatsapp: '+923121234567', is_verified: false, is_active: true, created_at: '' }, city: { id: 'c3', name: 'Mirpur', district: 'Mirpur', slug: 'mirpur' }, avg_rating: 4.4, review_count: 22 },
  { id: '10', shop_id: 's10', name: 'Kashmiri Pink Tea (Noon Chai) — 250g', slug: 'noon-chai-muzaffarabad', description: 'Authentic Kashmiri pink tea leaves. Brew the perfect creamy noon chai at home.', price: 480, old_price: null, category: 'food', city_id: 'c4', images: [], attributes: { Weight: '250g', Type: 'Loose Leaf Tea' }, tags: ['tea', 'noon-chai', 'kashmiri'], is_available: true, is_featured: true, created_at: '', shop: { id: 's10', owner_id: 'o10', name: 'Kashmir Tea House', slug: 'kashmir-tea-house', description: null, city_id: 'c4', category: 'food', logo_url: null, whatsapp: '+923231234567', is_verified: true, is_active: true, created_at: '' }, city: { id: 'c4', name: 'Muzaffarabad', district: 'Muzaffarabad', slug: 'muzaffarabad' }, avg_rating: 4.8, review_count: 76 },
]

function applyFilters(products: Product[], filters: ProductFilters): Product[] {
  let result = [...products]
  if (filters.city) result = result.filter((p) => p.city?.slug === filters.city)
  if (filters.category) result = result.filter((p) => p.category === filters.category)
  if (filters.search) result = result.filter((p) => p.name.toLowerCase().includes(filters.search.toLowerCase()))
  switch (filters.sort) {
    case 'price-low': result.sort((a, b) => a.price - b.price); break
    case 'price-high': result.sort((a, b) => b.price - a.price); break
    case 'rating': result.sort((a, b) => (b.avg_rating ?? 0) - (a.avg_rating ?? 0)); break
  }
  return result
}

export function useProducts(filters: ProductFilters) {
  const [products, setProducts] = useState<Product[]>(applyFilters(MOCK_PRODUCTS, filters))
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    const supabase = createClient()

    let query = supabase
      .from('products')
      .select('*, shop:shops(id,name,slug,whatsapp,is_verified,city:cities(id,name,slug)), city:cities(id,name,slug)')
      .eq('is_available', true)

    if (filters.city) query = query.eq('city_id', filters.city)
    if (filters.category) query = query.eq('category', filters.category)
    if (filters.search) query = query.ilike('name', `%${filters.search}%`)

    switch (filters.sort) {
      case 'price-low': query = query.order('price', { ascending: true }); break
      case 'price-high': query = query.order('price', { ascending: false }); break
      default: query = query.order('created_at', { ascending: false })
    }

    query.then(({ data, error }) => {
      if (!error && data && data.length > 0) {
        setProducts(data as Product[])
      } else {
        setProducts(applyFilters(MOCK_PRODUCTS, filters))
      }
      setLoading(false)
    })
  }, [filters.city, filters.category, filters.search, filters.sort])

  return { products, loading }
}
