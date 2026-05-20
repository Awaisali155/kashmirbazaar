import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { slugify } from '@/lib/utils'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const city = searchParams.get('city')
  const category = searchParams.get('category')

  const supabase = createClient()
  let query = supabase
    .from('shops')
    .select('*, city:cities(id,name,slug)')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (city) query = query.eq('city_id', city)
  if (category) query = query.eq('category', category)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ shops: data })
}

export async function POST(req: NextRequest) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const slug = slugify(body.name) + '-' + Date.now()

  const { data, error } = await supabase
    .from('shops')
    .insert({ ...body, owner_id: user.id, slug })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ shop: data }, { status: 201 })
}
