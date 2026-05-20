'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Search, ShoppingCart, Heart, User, Store, Menu, X } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useAuth } from '@/hooks/useAuth'
import CartSidebar from '@/components/marketplace/CartSidebar'

interface NavbarProps {
  onSearch?: (query: string) => void
}

export default function Navbar({ onSearch }: NavbarProps) {
  const { totalItems } = useCart()
  const { user, signOut } = useAuth()
  const [cartOpen, setCartOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch?.(searchValue)
  }

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#0a0f0a]/95 backdrop-blur-xl border-b border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="font-display text-xl font-bold text-white">
              Kashmir<span className="text-green-500">Bazaar</span>
            </span>
            <span className="hidden sm:inline-flex items-center bg-green-600/20 border border-green-600/30 text-green-400 text-[10px] font-semibold px-2 py-0.5 rounded-full">
              AJK
            </span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#607060]" />
              <input
                type="text"
                placeholder="Search products in AJK..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full bg-white/[0.05] border border-white/[0.08] rounded-full pl-9 pr-4 py-2 text-sm text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 focus:bg-white/[0.07] transition-all font-body"
              />
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/seller"
              className="hidden md:flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white rounded-full px-4 py-1.5 text-sm font-medium font-body transition-colors"
            >
              <Store className="w-3.5 h-3.5" />
              Sell on Bazaar
            </Link>

            <button
              onClick={() => setCartOpen(true)}
              className="relative bg-white/[0.07] border border-white/10 rounded-xl w-9 h-9 flex items-center justify-center hover:border-green-500/30 transition-colors"
            >
              <ShoppingCart className="w-4 h-4 text-[#eef4ee]" />
              {totalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems()}
                </span>
              )}
            </button>

            <button className="hidden sm:flex bg-white/[0.07] border border-white/10 rounded-xl w-9 h-9 items-center justify-center hover:border-green-500/30 transition-colors">
              <Heart className="w-4 h-4 text-[#eef4ee]" />
            </button>

            {user ? (
              <button
                onClick={signOut}
                className="bg-white/[0.07] border border-white/10 rounded-xl w-9 h-9 flex items-center justify-center hover:border-green-500/30 transition-colors"
                title="Sign out"
              >
                <User className="w-4 h-4 text-green-400" />
              </button>
            ) : (
              <Link
                href="/auth/login"
                className="bg-white/[0.07] border border-white/10 rounded-xl w-9 h-9 flex items-center justify-center hover:border-green-500/30 transition-colors"
              >
                <User className="w-4 h-4 text-[#9aaa9a]" />
              </Link>
            )}

            <button
              className="md:hidden bg-white/[0.07] border border-white/10 rounded-xl w-9 h-9 flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/[0.07] bg-[#0a0f0a] px-4 py-3">
            <Link
              href="/seller"
              className="flex items-center gap-2 text-sm text-[#eef4ee] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Store className="w-4 h-4 text-green-500" />
              Sell on Bazaar
            </Link>
          </div>
        )}
      </nav>

      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
