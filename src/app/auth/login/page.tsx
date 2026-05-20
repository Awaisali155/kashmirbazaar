'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'
import type { Metadata } from 'next'

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error: err } = await supabase.auth.signInWithPassword(data)
    if (err) {
      setError(err.message)
      setLoading(false)
    } else {
      router.push('/')
    }
  }

  const handleGoogle = async () => {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/` },
    })
  }

  return (
    <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="font-display text-2xl font-bold text-white">
            Kashmir<span className="text-green-500">Bazaar</span>
          </Link>
          <p className="text-[#607060] text-sm font-body mt-1">AJK&apos;s Own Marketplace</p>
        </div>

        <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-8">
          <h1 className="font-display text-xl font-bold text-[#eef4ee] mb-6">Welcome back</h1>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-body rounded-xl px-4 py-3 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white rounded-full py-3 font-body font-medium transition-colors"
            >
              {loading ? 'Signing in…' : 'Login'}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-white/[0.07]" />
            <span className="text-[#607060] text-xs font-body">or</span>
            <div className="flex-1 h-px bg-white/[0.07]" />
          </div>

          <button
            onClick={handleGoogle}
            className="w-full border border-white/[0.08] hover:border-green-500/30 text-[#eef4ee] rounded-full py-3 font-body text-sm transition-colors flex items-center justify-center gap-2"
          >
            <span className="text-base">G</span>
            Continue with Google
          </button>

          <p className="text-center text-sm text-[#607060] font-body mt-5">
            New to KashmirBazaar?{' '}
            <Link href="/auth/register" className="text-green-400 hover:text-green-300 transition-colors">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
