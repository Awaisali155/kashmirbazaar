import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const city = searchParams.get('city')
  const category = searchParams.get('category')
  const search = searchParams.get('search')
  const sort = searchParams.get('sort') ?? 'newest'
  const limit = parseInt(searchParams.get('limit') ?? '20')

  const supabase = createClient()
  let query = supabase
    .from('products')
    .select('*, shop:shops(id,name,slug,whatsapp,is_verified), city:cities(id,name,slug)')
    .eq('is_available', true)
    .limit(limit)

  if (city) query = query.eq('city_id', city)
  if (category) query = query.eq('category', category)
  if (search) query = query.ilike('name', `%${search}%`)

  switch (sort) {
    case 'price-low': query = query.order('price', { ascending: true }); break
    case 'price-high': query = query.order('price', { ascending: false }); break
    default: query = query.order('created_at', { ascending: false })
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ products: data })
}

export async function POST(req: NextRequest) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { data, error } = await supabase
    .from('products')
    .insert({ ...body })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ product: data }, { status: 201 })
}
