'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { createClient } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils'
import { Plus, Package, ShoppingBag, TrendingUp, Store, Trash2, Edit, ToggleLeft } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import type { Product, Shop } from '@/types'
import AddProductModal from './AddProductModal'

export default function SellerDashboard() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [shop, setShop] = useState<Shop | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (!user) return

    const supabase = createClient()
    Promise.all([
      supabase.from('shops').select('*, city:cities(id,name,slug)').eq('owner_id', user.id).single(),
      supabase.from('products').select('*, city:cities(id,name,slug), shop:shops(id,name,slug)').eq('is_available', true).order('created_at', { ascending: false }),
    ]).then(([{ data: shopData }, { data: productData }]) => {
      setShop(shopData as Shop)
      setProducts((productData as Product[]) ?? [])
      setLoading(false)
    })
  }, [user])

  const toggleAvailability = async (product: Product) => {
    const supabase = createClient()
    await supabase
      .from('products')
      .update({ is_available: !product.is_available })
      .eq('id', product.id)
    setProducts((ps) =>
      ps.map((p) => p.id === product.id ? { ...p, is_available: !p.is_available } : p)
    )
  }

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return
    const supabase = createClient()
    await supabase.from('products').delete().eq('id', id)
    setProducts((ps) => ps.filter((p) => p.id !== id))
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
        <div className="text-[#607060] font-body">Loading dashboard…</div>
      </div>
    )
  }

  const stats = [
    { label: 'Total Products', value: products.length, icon: Package },
    { label: 'Shop Status', value: shop?.is_active ? 'Active' : 'Inactive', icon: Store },
    { label: 'Total Orders', value: 0, icon: ShoppingBag },
    { label: "This Month's", value: 0, icon: TrendingUp },
  ]

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#eef4ee]">
              {shop ? shop.name : 'Seller Dashboard'}
            </h1>
            {shop?.city && (
              <p className="text-[#607060] text-sm font-body mt-0.5">{(shop.city as any).name}, AJK</p>
            )}
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-full px-5 py-2.5 text-sm font-body font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4 text-green-500" />
                <span className="text-[#607060] text-xs font-body">{label}</span>
              </div>
              <div className="font-display text-xl font-bold text-[#eef4ee]">{value}</div>
            </div>
          ))}
        </div>

        {/* No shop warning */}
        {!shop && (
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 mb-6 text-center">
            <p className="text-amber-400 font-body mb-3">You don&apos;t have a shop yet. Create one to start selling!</p>
            <button className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2.5 text-sm font-body font-medium transition-colors">
              Create My Shop
            </button>
          </div>
        )}

        {/* Products table */}
        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.07]">
            <h2 className="font-display text-base font-semibold text-[#eef4ee]">My Products</h2>
          </div>

          {products.length === 0 ? (
            <div className="py-16 text-center">
              <Package className="w-10 h-10 text-[#607060] mx-auto mb-3" />
              <p className="text-[#9aaa9a] font-body mb-4">No products yet</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2.5 text-sm font-body font-medium transition-colors"
              >
                Add Your First Product
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.07]">
                    {['Product', 'Price', 'City', 'Category', 'Status', 'Actions'].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-[#607060] text-xs font-body uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center text-xl overflow-hidden">
                            {product.images?.[0] ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={product.images[0]} alt="" className="w-full h-full object-cover rounded-xl" />
                            ) : '📦'}
                          </div>
                          <span className="text-sm text-[#eef4ee] font-body line-clamp-1 max-w-[160px]">
                            {product.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-green-400 text-sm font-body">{formatPrice(product.price)}</td>
                      <td className="px-5 py-3 text-[#9aaa9a] text-sm font-body">
                        {(product.city as any)?.name ?? '—'}
                      </td>
                      <td className="px-5 py-3">
                        <span className="bg-white/[0.06] text-[#9aaa9a] text-xs font-body px-2.5 py-1 rounded-full capitalize">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <button onClick={() => toggleAvailability(product)}>
                          <span className={`text-xs font-body px-2.5 py-1 rounded-full ${
                            product.is_available
                              ? 'bg-green-600/20 text-green-400'
                              : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {product.is_available ? 'Active' : 'Hidden'}
                          </span>
                        </button>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <button className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center hover:bg-white/[0.10] transition-colors">
                            <Edit className="w-3.5 h-3.5 text-[#9aaa9a]" />
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="w-7 h-7 rounded-lg bg-rose-500/10 flex items-center justify-center hover:bg-rose-500/20 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {showAddModal && shop && (
        <AddProductModal
          shop={shop}
          onClose={() => setShowAddModal(false)}
          onSuccess={(product) => {
            setProducts((ps) => [product, ...ps])
            setShowAddModal(false)
          }}
        />
      )}
    </>
  )
}
