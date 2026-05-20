import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import ShopCard from '@/components/marketplace/ShopCard'
import Navbar from '@/components/layout/Navbar'
import type { Shop } from '@/types'

export const metadata: Metadata = {
  title: 'All Shops | KashmirBazaar — AJK Online Marketplace',
  description: 'Browse all verified shops on KashmirBazaar. Find local sellers from all 10 districts of Azad Jammu & Kashmir.',
  keywords: ['AJK shops', 'Azad Kashmir sellers', 'KashmirBazaar shops'],
  openGraph: {
    title: 'All Shops | KashmirBazaar',
    description: 'Browse all verified shops from across AJK',
    url: 'https://kashmerbazaar.pk/shops',
    siteName: 'KashmirBazaar',
    locale: 'en_PK',
    type: 'website',
  },
}

export default async function ShopsPage() {
  const supabase = createClient()
  const { data: shops } = await supabase
    .from('shops')
    .select('*, city:cities(id,name,slug)')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(60)

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-display text-2xl font-bold text-[#eef4ee] mb-2">All AJK Shops</h1>
        <p className="text-[#607060] text-sm font-body mb-6">
          {shops?.length ?? 0} shops across Azad Jammu &amp; Kashmir
        </p>

        {shops && shops.length > 0 ? (
          <div className="flex flex-wrap gap-4">
            {shops.map((shop) => (
              <ShopCard key={shop.id} shop={shop as Shop} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🏪</div>
            <p className="text-[#9aaa9a] font-body">No shops yet. Be the first seller!</p>
          </div>
        )}
      </main>
    </>
  )
}
