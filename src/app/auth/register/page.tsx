'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'
import { AJK_DISTRICTS } from '@/types'

const schema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['buyer', 'seller']),
  phone: z.string().optional(),
  city: z.string().optional(),
})
type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState<'buyer' | 'seller'>('buyer')

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'buyer' },
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error: err } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          full_name: data.full_name,
          role: data.role,
          phone: data.phone,
        },
      },
    })
    if (err) {
      setError(err.message)
      setLoading(false)
    } else {
      router.push(data.role === 'seller' ? '/seller' : '/')
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="font-display text-2xl font-bold text-white">
            Kashmir<span className="text-green-500">Bazaar</span>
          </Link>
          <p className="text-[#607060] text-sm font-body mt-1">Join AJK&apos;s marketplace</p>
        </div>

        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-8">
          <h1 className="font-display text-xl font-bold text-[#eef4ee] mb-6">Create Account</h1>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-body rounded-xl px-4 py-3 mb-4">
              {error}
            </div>
          )}

          {/* Role toggle */}
          <div className="flex gap-2 mb-5">
            {(['buyer', 'seller'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => { setRole(r); setValue('role', r) }}
                className={`flex-1 py-2.5 rounded-full text-sm font-body font-medium transition-colors ${
                  role === r
                    ? 'bg-green-600 text-white'
                    : 'border border-white/10 text-[#9aaa9a] hover:border-green-500/30'
                }`}
              >
                {r === 'buyer' ? 'I want to Buy' : 'I want to Sell'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input type="hidden" {...register('role')} />

            <div>
              <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Full Name</label>
              <input
                {...register('full_name')}
                placeholder="Muhammad Ali"
                className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body transition-colors"
              />
              {errors.full_name && <p className="text-rose-400 text-xs font-body mt-1">{errors.full_name.message}</p>}
            </div>

            <div>
              <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Email</label>
              <input
                {...register('email')}
                type="email"
                placeholder="you@example.com"
                className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body transition-colors"
              />
              {errors.email && <p className="text-rose-400 text-xs font-body mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Password</label>
              <input
                {...register('password')}
                type="password"
                placeholder="••••••••"
                className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body transition-colors"
              />
              {errors.password && <p className="text-rose-400 text-xs font-body mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">WhatsApp Number (optional)</label>
              <input
                {...register('phone')}
                type="tel"
                placeholder="+92 300 0000000"
                className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] placeholder-[#607060] focus:outline-none focus:border-green-500/50 font-body transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-[#9aaa9a] font-body mb-1.5">Your City (AJK)</label>
              <select
                {...register('city')}
                className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#eef4ee] focus:outline-none focus:border-green-500/50 font-body transition-colors"
              >
                <option value="">Select your city</option>
                {AJK_DISTRICTS.map((d) => (
                  <optgroup key={d.name} label={d.name}>
                    {d.cities.map((city) => (
                      <option key={city} value={city.toLowerCase().replace(/\s+/g, '-')}>
                        {city}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white rounded-full py-3 font-body font-medium transition-colors mt-2"
            >
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-[#607060] font-body mt-5">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-green-400 hover:text-green-300 transition-colors">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
