import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import ProductGrid from '@/components/marketplace/ProductGrid'
import Navbar from '@/components/layout/Navbar'
import { MapPin, ShieldCheck, MessageCircle } from 'lucide-react'
import type { Shop, Product } from '@/types'
import Link from 'next/link'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createClient()
  const { data: shop } = await supabase
    .from('shops')
    .select('*, city:cities(name)')
    .eq('slug', params.slug)
    .single()

  if (!shop) return { title: 'Shop Not Found | KashmirBazaar' }
  const cityName = (shop.city as any)?.name ?? 'AJK'

  return {
    title: `${shop.name} — Shop in ${cityName} | KashmirBazaar`,
    description: `${shop.description ?? `Browse products from ${shop.name}`} — Shop on KashmirBazaar, AJK's trusted marketplace.`,
    openGraph: {
      title: `${shop.name} | KashmirBazaar`,
      description: shop.description ?? `Shop from ${shop.name} in ${cityName}`,
      url: `https://kashmerbazaar.pk/shops/${params.slug}`,
      siteName: 'KashmirBazaar',
      locale: 'en_PK',
      type: 'website',
    },
  }
}

export default async function ShopPage({ params }: Props) {
  const supabase = createClient()

  const [{ data: shop }, { data: products }] = await Promise.all([
    supabase
      .from('shops')
      .select('*, city:cities(id,name,slug,district), owner:profiles(full_name)')
      .eq('slug', params.slug)
      .single(),
    supabase
      .from('products')
      .select('*, shop:shops(id,name,slug,whatsapp,is_verified), city:cities(id,name,slug)')
      .eq('is_available', true)
      .order('created_at', { ascending: false }),
  ])

  if (!shop) notFound()

  const s = shop as unknown as Shop

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Shop header */}
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-2xl bg-green-600/10 border border-green-600/20 flex items-center justify-center text-4xl shrink-0 overflow-hidden">
              {s.logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.logo_url} alt={s.name} className="w-full h-full object-cover rounded-2xl" />
              ) : '🏪'}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h1 className="font-display text-2xl font-bold text-[#eef4ee]">{s.name}</h1>
                {s.is_verified && (
                  <span className="flex items-center gap-1 text-teal-400 text-xs font-body">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                )}
              </div>
              {s.city && (
                <p className="flex items-center gap-1 text-[#607060] text-sm font-body mb-2">
                  <MapPin className="w-3.5 h-3.5 text-green-500" />
                  {(s.city as any).name}, {(s.city as any).district}, AJK
                </p>
              )}
              {s.description && (
                <p className="text-[#9aaa9a] text-sm font-body">{s.description}</p>
              )}
            </div>
            {s.whatsapp && (
              <a
                href={`https://wa.me/${s.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ea952] text-white rounded-full px-4 py-2.5 text-sm font-body font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            )}
          </div>
        </div>

        <h2 className="font-display text-xl font-bold text-[#eef4ee] mb-5">
          Products ({products?.length ?? 0})
        </h2>
        <ProductGrid products={(products as unknown as Product[]) ?? []} />
      </main>
    </>
  )
}
