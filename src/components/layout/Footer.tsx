import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#080d08] border-t border-white/[0.07] mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-xl font-bold text-white mb-2">
              Kashmir<span className="text-green-500">Bazaar</span>
            </div>
            <p className="text-[#607060] text-sm font-body leading-relaxed mb-4">
              AJK&apos;s Own Marketplace — Buy &amp; Sell Locally. Connecting buyers and sellers across all 10 districts of Azad Jammu &amp; Kashmir.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.07] flex items-center justify-center text-[#9aaa9a] hover:border-green-500/30 hover:text-green-400 transition-colors text-xs font-bold">f</a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.07] flex items-center justify-center text-[#9aaa9a] hover:border-green-500/30 hover:text-green-400 transition-colors text-xs">in</a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.07] flex items-center justify-center text-[#9aaa9a] hover:border-[#25D366]/30 hover:text-[#25D366] transition-colors text-xs font-bold">W</a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.07] flex items-center justify-center text-[#9aaa9a] hover:border-rose-500/30 hover:text-rose-400 transition-colors text-xs font-bold">YT</a>
            </div>
          </div>

          {/* Districts */}
          <div>
            <h4 className="font-display font-semibold text-[#eef4ee] mb-3 text-sm">AJK Districts</h4>
            <ul className="space-y-2 font-body">
              {['Poonch', 'Bagh', 'Muzaffarabad', 'Mirpur', 'Kotli', 'Bhimber', 'Sudhanoti', 'Haveli', 'Neelum'].map((d) => (
                <li key={d}>
                  <Link href={`/${d.toLowerCase()}`} className="text-[#607060] hover:text-green-400 text-sm transition-colors">
                    {d}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sell */}
          <div>
            <h4 className="font-display font-semibold text-[#eef4ee] mb-3 text-sm">Sell on KashmirBazaar</h4>
            <ul className="space-y-2 font-body">
              {[
                { label: 'Open a Shop', href: '/seller' },
                { label: 'Seller Dashboard', href: '/seller/dashboard' },
                { label: 'Seller Guide', href: '/seller' },
                { label: 'Pricing', href: '/seller' },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[#607060] hover:text-green-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-display font-semibold text-[#eef4ee] mb-3 text-sm">Help</h4>
            <ul className="space-y-2 font-body">
              {[
                { label: 'How to Buy', href: '/' },
                { label: 'How to Sell', href: '/seller' },
                { label: 'WhatsApp Support', href: '/' },
                { label: 'All Products', href: '/products' },
                { label: 'All Shops', href: '/shops' },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[#607060] hover:text-green-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.05] px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[#607060] text-xs font-body">
            © 2024 KashmirBazaar. All rights reserved. Made with ❤️ for AJK.
          </p>
          <p className="text-[#607060] text-xs font-body">
            kashmerbazaar.pk
          </p>
        </div>
      </div>
    </footer>
  )
}
