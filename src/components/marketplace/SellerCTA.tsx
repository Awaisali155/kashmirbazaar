import Link from 'next/link'

export default function SellerCTA() {
  const steps = [
    { emoji: '🏪', title: 'Create Shop', desc: 'Register free and set up your shop in minutes' },
    { emoji: '📦', title: 'List Products', desc: 'Add photos, prices and descriptions easily' },
    { emoji: '💰', title: 'Get Orders', desc: 'Receive orders via cart or WhatsApp directly' },
  ]

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-br from-green-900/20 to-[#0a0f0a] border border-green-600/20 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-glow opacity-50 pointer-events-none" />

          <div className="relative">
            <div className="text-5xl mb-4">🚀</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#eef4ee] mb-3">
              Sell Anything in AJK — <span className="text-green-400">100% Free</span>
            </h2>
            <p className="text-[#9aaa9a] font-body text-base mb-10 max-w-xl mx-auto">
              Join thousands of AJK sellers. No listing fees, no commissions. Your shop, your rules.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {steps.map((step, i) => (
                <div key={step.title} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5 relative">
                  <div className="absolute -top-3 left-4 bg-green-600 text-white text-[11px] font-semibold w-6 h-6 rounded-full flex items-center justify-center font-body">
                    {i + 1}
                  </div>
                  <div className="text-3xl mb-2">{step.emoji}</div>
                  <h3 className="font-display text-base font-semibold text-[#eef4ee] mb-1">{step.title}</h3>
                  <p className="text-[#607060] text-sm font-body">{step.desc}</p>
                </div>
              ))}
            </div>

            <Link
              href="/seller"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white rounded-full px-10 py-4 font-body font-semibold text-base transition-all shadow-xl shadow-green-900/40"
            >
              Open My Free Shop in AJK →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
