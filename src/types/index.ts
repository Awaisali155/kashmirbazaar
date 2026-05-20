export interface City {
  id: string
  name: string
  district: string
  slug: string
}

export interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  city_id: string | null
  role: 'buyer' | 'seller' | 'admin'
  avatar_url: string | null
  created_at: string
  city?: City
}

export interface Shop {
  id: string
  owner_id: string
  name: string
  slug: string
  description: string | null
  city_id: string
  category: string
  logo_url: string | null
  whatsapp: string | null
  is_verified: boolean
  is_active: boolean
  created_at: string
  city?: City
  owner?: Profile
}

export interface Product {
  id: string
  shop_id: string
  name: string
  slug: string
  description: string | null
  price: number
  old_price: number | null
  category: string
  city_id: string
  images: string[]
  attributes: Record<string, string>
  tags: string[]
  is_available: boolean
  is_featured: boolean
  created_at: string
  shop?: Shop
  city?: City
  avg_rating?: number
  review_count?: number
}

export interface Order {
  id: string
  buyer_id: string
  shop_id: string
  product_id: string
  quantity: number
  total_price: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  payment_method: 'jazzcash' | 'easypaisa' | 'cod' | 'whatsapp'
  delivery_address: string | null
  notes: string | null
  created_at: string
  product?: Product
  shop?: Shop
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface ProductFilters {
  city: string | null
  category: string | null
  search: string
  sort: 'newest' | 'price-low' | 'price-high' | 'rating'
}

export const AJK_DISTRICTS = [
  { name: 'Poonch',       cities: ['Rawalakot', 'Hajira', 'Abbaspur', 'Khai Gala'] },
  { name: 'Bagh',         cities: ['Bagh', 'Dhirkot'] },
  { name: 'Muzaffarabad', cities: ['Muzaffarabad', 'Garhi Dupatta', 'Hattian Bala'] },
  { name: 'Mirpur',       cities: ['Mirpur', 'Dadyal', 'Chakswari', 'Islamgarh'] },
  { name: 'Kotli',        cities: ['Kotli', 'Sehnsa', 'Khuiratta'] },
  { name: 'Bhimber',      cities: ['Bhimber', 'Samahni'] },
  { name: 'Sudhanoti',    cities: ['Palandri'] },
  { name: 'Haveli',       cities: ['Forward Kahuta'] },
  { name: 'Neelum',       cities: ['Athmuqam'] },
] as const

export const CATEGORIES = [
  { value: 'electronics', label: 'Electronics' },
  { value: 'fashion',     label: 'Fashion' },
  { value: 'home',        label: 'Home & Living' },
  { value: 'food',        label: 'Food & Grocery' },
  { value: 'art',         label: 'Art & Crafts' },
  { value: 'beauty',      label: 'Beauty' },
  { value: 'wood',        label: 'Woodwork' },
  { value: 'livestock',   label: 'Livestock' },
  { value: 'property',    label: 'Property' },
  { value: 'books',       label: 'Books' },
] as const
