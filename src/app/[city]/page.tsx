import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import ProductGrid from '@/components/marketplace/ProductGrid'
import Navbar from '@/components/layout/Navbar'
import { AJK_DISTRICTS } from '@/types'
import type { Product } from '@/types'
import Link from 'next/link'
import { MapPin } from 'lucide-react'

const ALL_CITY_SLUGS = AJK_DISTRICTS.flatMap((d) =>
  d.cities.map((c) => ({ slug: c.toLowerCase().replace(/\s+/g, '-'), name: c, district: d.name }))
)

interface Props {
  params: { city: string }
}

export async function generateStaticParams() {
  return ALL_CITY_SLUGS.map(({ slug }) => ({ city: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cityInfo = ALL_CITY_SLUGS.find((c) => c.slug === params.city)
  if (!cityInfo) return { title: 'Not Found | KashmirBazaar' }
  return {
    title: `Buy Online in ${cityInfo.name} AJK | KashmirBazaar`,
    description: `Find the best products in ${cityInfo.name}, ${cityInfo.district} on KashmirBazaar — AJK's local online marketplace. Buy from verified local sellers.`,
    keywords: [`${cityInfo.name} online shopping`, `buy in ${cityInfo.name}`, 'AJK marketplace', 'Azad Kashmir'],
    openGraph: {
      title: `Online Shopping in ${cityInfo.name} | KashmirBazaar`,
      description: `Buy products from ${cityInfo.name}, ${cityInfo.district}, AJK.`,
      url: `https://kashmerbazaar.pk/${params.city}`,
      siteName: 'KashmirBazaar',
      locale: 'en_PK',
      type: 'website',
    },
  }
}

export default async function CityPage({ params }: Props) {
  const cityInfo = ALL_CITY_SLUGS.find((c) => c.slug === params.city)
  if (!cityInfo) notFound()

  const supabase = createClient()
  const { data: city } = await supabase
    .from('cities')
    .select('id, name, district, slug')
    .eq('slug', params.city)
    .single()

  let products: Product[] = []
  if (city) {
    const { data } = await supabase
      .from('products')
      .select('*, shop:shops(id,name,slug,whatsapp,is_verified), city:cities(id,name,slug)')
      .eq('city_id', city.id)
      .eq('is_available', true)
      .order('created_at', { ascending: false })
      .limit(60)
    products = (data as unknown as Product[]) ?? []
  }

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-sm text-[#607060] font-body mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-green-400 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#9aaa9a]">{cityInfo.name}</span>
        </div>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-green-600/10 border border-green-600/20 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-green-500" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#eef4ee]">
              Online Shopping in {cityInfo.name}
            </h1>
            <p className="text-[#607060] text-sm font-body">
              {cityInfo.district} District, Azad Kashmir — {products.length} products available
            </p>
          </div>
        </div>

        <div className="bg-green-600/10 border border-green-600/20 rounded-xl px-4 py-3 mb-8 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-green-400 shrink-0" />
          <span className="text-green-400 text-sm font-body">
            Showing all products from <strong>{cityInfo.name}</strong>, {cityInfo.district}, AJK
          </span>
        </div>

        <ProductGrid products={products} cityName={cityInfo.name} />
      </main>
    </>
  )
}
