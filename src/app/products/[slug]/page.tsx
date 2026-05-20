import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { formatPrice, calcDiscount } from '@/lib/utils'
import { whatsappOrderURL } from '@/lib/whatsapp'
import type { Product } from '@/types'
import AddToCartButton from './AddToCartButton'
import { Star, MapPin, ShieldCheck, Share2, Heart } from 'lucide-react'
import Link from 'next/link'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createClient()
  const { data: product } = await supabase
    .from('products')
    .select('*, shop:shops(name), city:cities(name)')
    .eq('slug', params.slug)
    .single()

  if (!product) return { title: 'Product Not Found | KashmirBazaar' }

  const cityName = (product.city as any)?.name ?? 'AJK'
  const shopName = (product.shop as any)?.name ?? 'KashmirBazaar'

  return {
    title: `Buy ${product.name} in ${cityName} AJK | KashmirBazaar`,
    description: `${product.name} available in ${cityName}, Azad Kashmir. Shop from ${shopName} on KashmirBazaar — AJK's trusted local marketplace.`,
    keywords: ['KashmirBazaar', product.name, cityName, 'AJK online shopping', 'Azad Kashmir'],
    openGraph: {
      title: `Buy ${product.name} in ${cityName} | KashmirBazaar`,
      description: `${product.name} available in ${cityName}, Azad Kashmir.`,
      url: `https://kashmerbazaar.pk/products/${params.slug}`,
      siteName: 'KashmirBazaar',
      locale: 'en_PK',
      type: 'website',
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const supabase = createClient()
  const { data: product } = await supabase
    .from('products')
    .select('*, shop:shops(id,name,slug,whatsapp,is_verified,logo_url,city:cities(name,slug)), city:cities(id,name,slug,district)')
    .eq('slug', params.slug)
    .single()

  if (!product) notFound()

  const p = product as unknown as Product
  const discount = p.old_price ? calcDiscount(p.price, p.old_price) : 0
  const rating = p.avg_rating ?? 4.5

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-sm text-[#607060] font-body mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-green-400 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-green-400 transition-colors">Products</Link>
        <span>/</span>
        <span className="text-[#9aaa9a]">{p.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div>
          <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden aspect-square flex items-center justify-center">
            {p.images?.[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
            ) : (
              <div className="text-8xl">📦</div>
            )}
          </div>
          {p.images?.length > 1 && (
            <div className="flex gap-2 mt-3">
              {p.images.slice(1, 5).map((img: string, i: number) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={img} alt="" className="w-16 h-16 object-cover rounded-xl border border-white/[0.07] cursor-pointer hover:border-green-500/30 transition-colors" />
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {/* Shop card */}
          {p.shop && (
            <Link href={`/shops/${(p.shop as any).slug}`}>
              <div className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.07] rounded-xl p-3 mb-4 hover:border-green-500/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-green-600/10 border border-green-600/20 flex items-center justify-center text-xl">
                  {(p.shop as any).logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={(p.shop as any).logo_url} alt="" className="w-full h-full object-cover rounded-xl" />
                  ) : '🏪'}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-body font-medium text-[#eef4ee]">{(p.shop as any).name}</span>
                    {(p.shop as any).is_verified && (
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                    )}
                  </div>
                  {p.city && (
                    <span className="flex items-center gap-1 text-[11px] text-[#607060] font-body">
                      <MapPin className="w-2.5 h-2.5 text-green-500" />
                      {(p.city as any).name}, AJK
                    </span>
                  )}
                </div>
              </div>
            </Link>
          )}

          <h1 className="font-display text-2xl md:text-3xl font-bold text-[#eef4ee] mb-3 leading-snug">
            {p.name}
          </h1>

          {/* Stars */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} className={`w-4 h-4 ${s <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-[#607060]'}`} />
              ))}
            </div>
            <span className="text-[#607060] text-sm font-body">{rating.toFixed(1)}</span>
            {p.review_count ? <span className="text-[#607060] text-sm font-body">({p.review_count} reviews)</span> : null}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-4">
            <span className="font-display text-3xl font-bold text-green-400">{formatPrice(p.price)}</span>
            {p.old_price && (
              <>
                <span className="text-[#607060] line-through font-body">{formatPrice(p.old_price)}</span>
                <span className="bg-rose-500 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">-{discount}%</span>
              </>
            )}
          </div>

          {/* Description */}
          {p.description && (
            <p className="text-[#9aaa9a] font-body text-sm leading-relaxed mb-4">
              {p.description}
            </p>
          )}

          {/* Attributes */}
          {p.attributes && Object.keys(p.attributes).length > 0 && (
            <div className="grid grid-cols-2 gap-2 mb-4">
              {Object.entries(p.attributes).map(([k, v]) => (
                <div key={k} className="bg-white/[0.04] border border-white/[0.07] rounded-xl px-3 py-2">
                  <div className="text-[10px] text-[#607060] font-body uppercase tracking-wide">{k}</div>
                  <div className="text-sm text-[#eef4ee] font-body mt-0.5">{v}</div>
                </div>
              ))}
            </div>
          )}

          {/* Tags */}
          {p.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {p.tags.map((tag: string) => (
                <span key={tag} className="bg-white/[0.05] border border-white/[0.08] text-[#9aaa9a] text-xs font-body px-2.5 py-0.5 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <AddToCartButton product={p} />

          <div className="flex gap-2 mt-3">
            <button className="flex-1 flex items-center justify-center gap-1.5 border border-white/10 hover:border-rose-500/30 text-[#9aaa9a] hover:text-rose-400 rounded-full py-2.5 text-sm font-body transition-colors">
              <Heart className="w-4 h-4" /> Wishlist
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 border border-white/10 hover:border-green-500/30 text-[#9aaa9a] hover:text-green-400 rounded-full py-2.5 text-sm font-body transition-colors">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
