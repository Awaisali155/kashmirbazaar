import Link from 'next/link'
import ShopCard from './ShopCard'
import type { Shop } from '@/types'

const MOCK_SHOPS: (Shop & { avg_rating: number })[] = [
  { id: '1', owner_id: '1', name: 'Rawalakot Organics', slug: 'rawalakot-organics', description: null, city_id: '1', category: 'food', logo_url: null, whatsapp: null, is_verified: true, is_active: true, created_at: '', city: { id: '1', name: 'Rawalakot', district: 'Poonch', slug: 'rawalakot' }, avg_rating: 4.9 },
  { id: '2', owner_id: '2', name: 'Bagh Woodcraft', slug: 'bagh-woodcraft', description: null, city_id: '2', category: 'wood', logo_url: null, whatsapp: null, is_verified: true, is_active: true, created_at: '', city: { id: '2', name: 'Bagh', district: 'Bagh', slug: 'bagh' }, avg_rating: 4.7 },
  { id: '3', owner_id: '3', name: 'Mirpur Electronics', slug: 'mirpur-electronics', description: null, city_id: '3', category: 'electronics', logo_url: null, whatsapp: null, is_verified: false, is_active: true, created_at: '', city: { id: '3', name: 'Mirpur', district: 'Mirpur', slug: 'mirpur' }, avg_rating: 4.6 },
  { id: '4', owner_id: '4', name: 'AJK Fashion House', slug: 'ajk-fashion-house', description: null, city_id: '4', category: 'fashion', logo_url: null, whatsapp: null, is_verified: true, is_active: true, created_at: '', city: { id: '4', name: 'Muzaffarabad', district: 'Muzaffarabad', slug: 'muzaffarabad' }, avg_rating: 4.8 },
  { id: '5', owner_id: '5', name: 'Kotli Art Gallery', slug: 'kotli-art-gallery', description: null, city_id: '5', category: 'art', logo_url: null, whatsapp: null, is_verified: true, is_active: true, created_at: '', city: { id: '5', name: 'Kotli', district: 'Kotli', slug: 'kotli' }, avg_rating: 5.0 },
  { id: '6', owner_id: '6', name: 'Neelum Valley Store', slug: 'neelum-valley-store', description: null, city_id: '6', category: 'home', logo_url: null, whatsapp: null, is_verified: false, is_active: true, created_at: '', city: { id: '6', name: 'Athmuqam', district: 'Neelum', slug: 'athmuqam' }, avg_rating: 4.5 },
]

interface ShopsRowProps {
  shops?: Shop[]
}

export default function ShopsRow({ shops }: ShopsRowProps) {
  const displayShops = shops?.length ? shops : MOCK_SHOPS

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl font-bold text-[#eef4ee]">
            Top AJK Shops
          </h2>
          <Link href="/shops" className="text-green-400 text-sm font-body hover:text-green-300 transition-colors">
            View all →
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {displayShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop as any} />
          ))}
        </div>
      </div>
    </section>
  )
}
