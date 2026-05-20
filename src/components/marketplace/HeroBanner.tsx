import Link from 'next/link'

export default function HeroBanner() {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-green-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        {/* Tag pill */}
        <div className="inline-flex items-center gap-2 bg-green-600/10 border border-green-600/20 text-green-400 text-sm font-body px-4 py-1.5 rounded-full mb-6">
          🏔️ Azad Jammu &amp; Kashmir&apos;s Own Marketplace
        </div>

        {/* Headline */}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#eef4ee] leading-tight mb-4">
          Buy &amp; Sell Anything in{' '}
          <span className="text-green-500">AJK</span>
          {' '}—{' '}
          <span className="text-amber-400">Locally</span>
        </h1>

        <p className="text-[#9aaa9a] font-body text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Discover authentic products from all 10 districts of Azad Kashmir.
          Support local sellers, buy fresh, and sell your goods to the entire AJK community.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <Link
            href="/seller"
            className="bg-green-600 hover:bg-green-700 text-white rounded-full px-8 py-3 font-body font-medium text-base transition-colors shadow-lg shadow-green-900/30"
          >
            Open My Shop Free
          </Link>
          <Link
            href="/products"
            className="border border-white/20 hover:border-green-500 text-white rounded-full px-8 py-3 font-body font-medium text-base transition-colors"
          >
            Browse Products
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          {[
            { value: '8K+', label: 'Sellers' },
            { value: '50K+', label: 'Products' },
            { value: '10', label: 'Districts' },
            { value: '4.9★', label: 'Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl font-bold text-green-400">{stat.value}</div>
              <div className="text-[#607060] text-sm font-body">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
