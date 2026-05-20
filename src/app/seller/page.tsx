import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'

export const metadata: Metadata = {
  title: 'Sell on KashmirBazaar — Open Your Free Shop in AJK',
  description: 'Start selling in Azad Kashmir for free. Open your shop on KashmirBazaar and reach buyers across all 10 districts of AJK.',
  keywords: ['sell in AJK', 'Azad Kashmir seller', 'KashmirBazaar seller', 'open shop AJK'],
  openGraph: {
    title: 'Sell on KashmirBazaar | Free Shop for AJK Sellers',
    description: 'Open a free shop and sell to buyers across Azad Kashmir.',
    url: 'https://kashmerbazaar.pk/seller',
    siteName: 'KashmirBazaar',
    locale: 'en_PK',
    type: 'website',
  },
}

export default function SellerPage() {
  const benefits = [
    { emoji: '🆓', title: 'Completely Free', desc: 'No setup fees, no monthly charges, no commissions on sales.' },
    { emoji: '📱', title: 'WhatsApp Orders', desc: 'Buyers can contact you directly on WhatsApp for quick deals.' },
    { emoji: '🏔️', title: 'All 10 Districts', desc: 'Reach buyers from Rawalakot to Mirpur across all of AJK.' },
    { emoji: '🔍', title: 'Google SEO', desc: 'Your products show up in Google search results for AJK buyers.' },
    { emoji: '📦', title: 'Easy Listing', desc: 'Add products with photos, prices and descriptions in minutes.' },
    { emoji: '⭐', title: 'Build Reputation', desc: 'Earn reviews and get verified status for higher trust.' },
  ]

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="py-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-glow opacity-60 pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 bg-green-600/10 border border-green-600/20 text-green-400 text-sm font-body px-4 py-1.5 rounded-full mb-5">
              🚀 100% Free — No Hidden Fees
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[#eef4ee] mb-4 leading-tight">
              Sell Anything in{' '}
              <span className="text-green-500">AJK</span>
              <br />for Free
            </h1>
            <p className="text-[#9aaa9a] font-body text-lg mb-8 max-w-xl mx-auto">
              Join thousands of AJK sellers on KashmirBazaar. List your products, receive orders, and grow your business locally.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/auth/register?role=seller" className="bg-green-600 hover:bg-green-700 text-white rounded-full px-8 py-3 font-body font-medium transition-colors shadow-lg shadow-green-900/30">
                Open My Free Shop
              </Link>
              <Link href="/seller/dashboard" className="border border-white/20 hover:border-green-500 text-white rounded-full px-8 py-3 font-body font-medium transition-colors">
                Go to Dashboard
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="font-display text-2xl font-bold text-[#eef4ee] text-center mb-8">
              Why Sell on KashmirBazaar?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {benefits.map((b) => (
                <div key={b.title} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5 hover:border-green-500/30 transition-colors">
                  <div className="text-3xl mb-3">{b.emoji}</div>
                  <h3 className="font-display text-base font-semibold text-[#eef4ee] mb-1">{b.title}</h3>
                  <p className="text-[#607060] text-sm font-body">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 text-center">
          <div className="max-w-xl mx-auto px-4">
            <h2 className="font-display text-2xl font-bold text-[#eef4ee] mb-4">Ready to Start?</h2>
            <p className="text-[#9aaa9a] font-body mb-6">Create your account, set up your shop, and start listing products in under 5 minutes.</p>
            <Link href="/auth/register" className="inline-flex bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white rounded-full px-10 py-4 font-body font-semibold transition-all shadow-xl shadow-green-900/40">
              Start Selling Now — It&apos;s Free
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}
