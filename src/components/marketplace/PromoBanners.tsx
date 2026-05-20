import Link from 'next/link'

export default function PromoBanners() {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Crafts */}
          <div className="relative bg-gradient-to-br from-green-900/30 to-[#0a0f0a] border border-green-600/20 rounded-2xl p-6 overflow-hidden">
            <div className="absolute right-4 top-4 text-6xl opacity-20">🎨</div>
            <span className="inline-block bg-teal-600 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full mb-3">
              Handmade
            </span>
            <h3 className="font-display text-xl font-bold text-[#eef4ee] mb-1">
              Local Handmade Crafts
            </h3>
            <p className="text-[#9aaa9a] text-sm font-body mb-4">
              Authentic AJK woodwork, embroidery &amp; art — straight from local artisans.
            </p>
            <Link
              href="/products?category=art"
              className="inline-flex items-center gap-2 bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 text-[#eef4ee] rounded-full px-4 py-2 text-sm font-body transition-colors"
            >
              Explore Crafts →
            </Link>
          </div>

          {/* Sell */}
          <div className="relative bg-gradient-to-br from-amber-900/20 to-[#0a0f0a] border border-amber-600/20 rounded-2xl p-6 overflow-hidden">
            <div className="absolute right-4 top-4 text-6xl opacity-20">🛍️</div>
            <span className="inline-block bg-amber-600 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full mb-3">
              Free
            </span>
            <h3 className="font-display text-xl font-bold text-[#eef4ee] mb-1">
              Start Selling in AJK
            </h3>
            <p className="text-[#9aaa9a] text-sm font-body mb-4">
              Free shop for every seller in all 10 districts — no commissions, no fees.
            </p>
            <Link
              href="/seller"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-full px-4 py-2 text-sm font-body transition-colors"
            >
              Open Free Shop →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
