'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Plus, Minus } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { slugify } from '@/lib/utils'
import { AJK_DISTRICTS, CATEGORIES } from '@/types'
import type { Product, Shop } from '@/types'

const schema = z.object({
  name: z.string().min(3),
  description: z.string().optional(),
  price: z.coerce.number().positive(),
  old_price: z.coerce.number().positive().optional().or(z.literal('')),
  category: z.string().min(1, 'Select a category'),
  city_slug: z.string().min(1, 'Select a city'),
  tags: z.string().optional(),
})
type FormData = z.infer<typeof schema>

interface AddProductModalProps {
  shop: Shop
  onClose: () => void
  onSuccess: (product: Product) => void
}

export default function AddProductModal({ shop, onClose, onSuccess }: AddProductModalProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [attrs, setAttrs] = useState<{ key: string; value: string }[]>([])

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError('')
    const supabase = createClient()

    const { data: cityData } = await supabase
      .from('cities')
      .select('id')
      .eq('slug', data.city_slug)
      .single()

    if (!cityData) {
      setError('City not found')
      setLoading(false)
      return
    }

    const attributes: Record<string, string> = {}
    attrs.forEach((a) => { if (a.key && a.value) attributes[a.key] = a.value })

    const slug = `${slugify(data.name)}-${Date.now()}`

    const { data: product, error: err } = await supabase
      .from('products')
      .insert({
        shop_id: shop.id,
        name: data.name,
        slug,
        description: data.description,
        price: data.price,
        old_price: data.old_price || null,
        category: data.category,
        city_id: cityData.id,
        tags: data.tags ? data.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        attributes,
        is_available: true,
      })
      .select('*, city:cities(id,name,slug), shop:shops(id,name,slug,whatsapp,is_verified)')
      .single()

    if (err) {
      setError(err.message)
      setLoading(false)
    } else {
      onSuccess(product as unknown as Product)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#0f150f] border border-white/[0.10] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-white/[0.07]">
          <h2 className="font-display text-lg font-bold text-[#eef4ee]">Add Product</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/[0.07] flex items-center justify-center hover:bg-white/[0.12] transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {error && (
          <div className="mx-5 mt-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-body rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          <div>
            <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Product Name *</label>
            <input {...register('name')} className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body" placeholder="Organic Honey from Bagh" />
            {errors.name && <p className="text-rose-400 text-xs font-body mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Description</label>
            <textarea {...register('description')} rows={3} className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body resize-none" placeholder="Describe your product..." />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Price (Rs.) *</label>
              <input {...register('price')} type="number" min="1" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] focus:outline-none focus:border-green-500/50 font-body" placeholder="1500" />
              {errors.price && <p className="text-rose-400 text-xs font-body mt-1">{errors.price.message}</p>}
            </div>
            <div>
              <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Old Price (Rs.)</label>
              <input {...register('old_price')} type="number" min="1" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] focus:outline-none focus:border-green-500/50 font-body" placeholder="2000" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Category *</label>
            <select {...register('category')} className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] focus:outline-none focus:border-green-500/50 font-body">
              <option value="">Select category</option>
              {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            {errors.category && <p className="text-rose-400 text-xs font-body mt-1">{errors.category.message}</p>}
          </div>

          <div>
            <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">City *</label>
            <select {...register('city_slug')} className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] focus:outline-none focus:border-green-500/50 font-body">
              <option value="">Select city</option>
              {AJK_DISTRICTS.map((d) => (
                <optgroup key={d.name} label={d.name}>
                  {d.cities.map((city) => (
                    <option key={city} value={city.toLowerCase().replace(/\s+/g, '-')}>{city}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.city_slug && <p className="text-rose-400 text-xs font-body mt-1">{errors.city_slug.message}</p>}
          </div>

          {/* Attributes */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm text-[#9aaa9a] font-body">Attributes</label>
              <button type="button" onClick={() => setAttrs([...attrs, { key: '', value: '' }])} className="text-green-400 text-xs font-body flex items-center gap-1 hover:text-green-300">
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            {attrs.map((attr, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input value={attr.key} onChange={(e) => setAttrs(attrs.map((a, j) => j === i ? { ...a, key: e.target.value } : a))} placeholder="e.g. Weight" className="flex-1 bg-white/[0.05] border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body" />
                <input value={attr.value} onChange={(e) => setAttrs(attrs.map((a, j) => j === i ? { ...a, value: e.target.value } : a))} placeholder="e.g. 1kg" className="flex-1 bg-white/[0.05] border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body" />
                <button type="button" onClick={() => setAttrs(attrs.filter((_, j) => j !== i))} className="w-8 h-8 flex items-center justify-center rounded-lg bg-rose-500/10 hover:bg-rose-500/20 transition-colors">
                  <Minus className="w-3 h-3 text-rose-400" />
                </button>
              </div>
            ))}
          </div>

          <div>
            <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Tags (comma separated)</label>
            <input {...register('tags')} className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body" placeholder="organic, honey, bagh" />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white rounded-full py-3 font-body font-medium transition-colors">
            {loading ? 'Adding Product…' : 'Add Product'}
          </button>
        </form>
      </div>
    </div>
  )
}
