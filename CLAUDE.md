# KASHMIRBAZAAR — BUILD INSTRUCTIONS FOR CLAUDE

You are building a complete full-stack e-commerce marketplace web application called **KashmirBazaar**.
Read this entire file before writing a single line of code. Then build everything from top to bottom.

---

## WHAT IS THIS PROJECT

KashmirBazaar is a multi-vendor online marketplace for Azad Jammu & Kashmir (AJK), Pakistan.

- Any person can open a free shop and list their products
- Any person can browse products, filter by AJK city, and buy
- Buyers can order via cart checkout OR contact the seller directly on WhatsApp
- The platform covers all 10 districts and 21 cities of AJK
- It is built for Google SEO so it ranks for searches like "buy online Rawalakot" or "Bagh honey for sale"

**Brand name:** KashmirBazaar
**Tagline:** AJK's Own Marketplace — Buy & Sell Locally
**Target domain:** kashmerbazaar.pk

---

## TECH STACK — USE EXACTLY THESE, NO SUBSTITUTIONS

| What | Technology |
|------|-----------|
| Framework | Next.js 14 with App Router |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Image uploads | Cloudinary via next-cloudinary |
| State management | Zustand |
| Forms | React Hook Form + Zod |
| Deployment target | Vercel |
| Package manager | npm |

---

## DESIGN SYSTEM — FOLLOW THIS EXACTLY

### Theme
- **Mode:** Dark theme throughout — no light mode needed
- **Background:** `#0a0f0a` (very dark, almost black with a green tint)
- **Surface cards:** `bg-white/[0.04]` with `border border-white/[0.07]`
- **Card hover:** `hover:border-green-500/30 hover:translate-y-[-4px]`

### Colors
```
Brand green (primary):   #16a34a  → Tailwind: green-600
Brand green light:       #22c55e  → Tailwind: green-500
Accent green (hover):    #15803d  → Tailwind: green-700
Text primary:            #eef4ee
Text secondary:          #9aaa9a
Text muted:              #607060
Gold (ratings/stars):    #f59e0b  → Tailwind: amber-400
Teal (badges/new):       #0d9488  → Tailwind: teal-600
Rose (sale/heart):       #f43f5e  → Tailwind: rose-500
WhatsApp green:          #25D366
```

### Typography
- **Headings font:** Playfair Display (from Google Fonts)
- **Body font:** DM Sans (from Google Fonts)
- Import both in `src/app/layout.tsx` using `next/font/google`
- Use `font-display` class for all headings (h1, h2, h3, section titles)
- Use `font-body` class for all body text, buttons, inputs

### Buttons
```
Primary button:   bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2.5 font-medium
Outline button:   border border-white/20 hover:border-green-500 text-white rounded-full px-6 py-2.5
WhatsApp button:  bg-[#25D366] hover:bg-[#1ea952] text-white rounded-full
Icon button:      bg-white/[0.07] border border-white/10 rounded-xl w-9 h-9 flex items-center justify-center
```

### Cards
```
Product card:   bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden
                hover:border-green-500/30 hover:-translate-y-1 transition-all duration-300
Shop card:      bg-white/[0.04] border border-white/[0.07] rounded-2xl p-4 text-center
                hover:border-green-500/30 hover:-translate-y-0.5 transition-all duration-200
```

### Badges
```
New badge:      bg-teal-600 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full
Sale badge:     bg-rose-500 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full
City badge:     bg-green-600/80 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full
                flex items-center gap-1 — shown on EVERY product card image (bottom-left)
Verified badge: text-teal-400 text-[11px] flex items-center gap-1
```

---

## PROJECT FILE STRUCTURE — CREATE ALL OF THESE

```
kashmirbazaar/
├── CLAUDE.md                          ← this file
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── next-sitemap.config.js
├── .env.local.example
├── .gitignore
│
├── src/
│   ├── app/
│   │   ├── layout.tsx                 ← root layout with fonts, navbar, footer
│   │   ├── page.tsx                   ← homepage
│   │   ├── globals.css                ← tailwind directives + custom CSS
│   │   │
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   │
│   │   ├── products/
│   │   │   ├── page.tsx               ← all products with filters
│   │   │   └── [slug]/page.tsx        ← single product (SSR + SEO metadata)
│   │   │
│   │   ├── shops/
│   │   │   ├── page.tsx               ← all shops
│   │   │   └── [slug]/page.tsx        ← single shop page
│   │   │
│   │   ├── seller/
│   │   │   ├── page.tsx               ← seller onboarding/signup
│   │   │   └── dashboard/page.tsx     ← seller dashboard
│   │   │
│   │   ├── [city]/
│   │   │   └── page.tsx               ← city landing page e.g. /rawalakot
│   │   │
│   │   └── api/
│   │       ├── products/route.ts
│   │       ├── shops/route.ts
│   │       └── orders/route.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── CategoryBar.tsx
│   │   │
│   │   ├── marketplace/
│   │   │   ├── CityFilterBar.tsx      ← THE most important component
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   ├── ShopCard.tsx
│   │   │   ├── ShopsRow.tsx
│   │   │   ├── HeroBanner.tsx
│   │   │   ├── TrustBar.tsx
│   │   │   ├── PromoBanners.tsx
│   │   │   ├── ProductModal.tsx       ← product quick-view modal
│   │   │   ├── CartSidebar.tsx
│   │   │   └── SellerCTA.tsx
│   │   │
│   │   └── ui/                        ← shadcn components live here
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   ├── cloudinary.ts
│   │   ├── whatsapp.ts
│   │   └── utils.ts
│   │
│   ├── hooks/
│   │   ├── useCart.ts                 ← Zustand cart store
│   │   ├── useProducts.ts
│   │   └── useAuth.ts
│   │
│   └── types/
│       └── index.ts
│
└── supabase/
    └── migrations/
        └── 001_initial_schema.sql
```

---

## DATABASE SCHEMA

Create this exact SQL in `supabase/migrations/001_initial_schema.sql`:

```sql
-- Enable UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Cities
CREATE TABLE cities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  district TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Profiles (auto-created on signup)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  city_id UUID REFERENCES cities(id),
  role TEXT DEFAULT 'buyer' CHECK (role IN ('buyer','seller','admin')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create profile trigger
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'avatar_url');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Shops
CREATE TABLE shops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  city_id UUID REFERENCES cities(id),
  category TEXT NOT NULL,
  logo_url TEXT,
  whatsapp TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL CHECK (price > 0),
  old_price NUMERIC(10,2),
  category TEXT NOT NULL,
  city_id UUID REFERENCES cities(id),
  images TEXT[] DEFAULT '{}',
  attributes JSONB DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  is_available BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID REFERENCES profiles(id),
  shop_id UUID NOT NULL REFERENCES shops(id),
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL DEFAULT 1,
  total_price NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','shipped','delivered','cancelled')),
  payment_method TEXT CHECK (payment_method IN ('jazzcash','easypaisa','cod','whatsapp')),
  delivery_address TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  buyer_id UUID NOT NULL REFERENCES profiles(id),
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(product_id, buyer_id)
);

-- Indexes for fast city+category filtering
CREATE INDEX idx_products_city ON products(city_id);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_shop ON products(shop_id);
CREATE INDEX idx_shops_city ON shops(city_id);
CREATE INDEX idx_shops_owner ON shops(owner_id);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cities public read" ON cities FOR SELECT USING (true);
CREATE POLICY "Products public read" ON products FOR SELECT USING (is_available = true);
CREATE POLICY "Shops public read" ON shops FOR SELECT USING (is_active = true);
CREATE POLICY "Reviews public read" ON reviews FOR SELECT USING (true);
CREATE POLICY "Users read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Sellers create shops" ON shops FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Sellers update own shops" ON shops FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Sellers manage own products" ON products
  FOR ALL USING (shop_id IN (SELECT id FROM shops WHERE owner_id = auth.uid()));
CREATE POLICY "Buyers create orders" ON orders FOR INSERT WITH CHECK (auth.uid() = buyer_id);
CREATE POLICY "Users read own orders" ON orders FOR SELECT
  USING (buyer_id = auth.uid() OR shop_id IN (SELECT id FROM shops WHERE owner_id = auth.uid()));

-- Seed AJK Cities
INSERT INTO cities (name, district, slug) VALUES
  ('Rawalakot','Poonch','rawalakot'), ('Hajira','Poonch','hajira'),
  ('Abbaspur','Poonch','abbaspur'), ('Khai Gala','Poonch','khai-gala'),
  ('Bagh','Bagh','bagh'), ('Dhirkot','Bagh','dhirkot'),
  ('Muzaffarabad','Muzaffarabad','muzaffarabad'),
  ('Garhi Dupatta','Muzaffarabad','garhi-dupatta'),
  ('Hattian Bala','Muzaffarabad','hattian-bala'),
  ('Mirpur','Mirpur','mirpur'), ('Dadyal','Mirpur','dadyal'),
  ('Chakswari','Mirpur','chakswari'), ('Islamgarh','Mirpur','islamgarh'),
  ('Kotli','Kotli','kotli'), ('Sehnsa','Kotli','sehnsa'),
  ('Khuiratta','Kotli','khuiratta'), ('Bhimber','Bhimber','bhimber'),
  ('Samahni','Bhimber','samahni'), ('Palandri','Sudhanoti','palandri'),
  ('Forward Kahuta','Haveli','forward-kahuta'),
  ('Athmuqam','Neelum','athmuqam')
ON CONFLICT (slug) DO NOTHING;
```

---

## TYPESCRIPT TYPES — src/types/index.ts

```typescript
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
  { name: 'Poonch',       cities: ['Rawalakot','Hajira','Abbaspur','Khai Gala'] },
  { name: 'Bagh',         cities: ['Bagh','Dhirkot'] },
  { name: 'Muzaffarabad', cities: ['Muzaffarabad','Garhi Dupatta','Hattian Bala'] },
  { name: 'Mirpur',       cities: ['Mirpur','Dadyal','Chakswari','Islamgarh'] },
  { name: 'Kotli',        cities: ['Kotli','Sehnsa','Khuiratta'] },
  { name: 'Bhimber',      cities: ['Bhimber','Samahni'] },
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
```

---

## EVERY PAGE — WHAT TO BUILD

### Homepage  `src/app/page.tsx`

Build these sections in this order, top to bottom:

**1. Navbar** (sticky, `z-50`)
- Left: Logo "Kashmir**Bazaar**" with AJK badge pill
- Center: Search input (full-width, dark bg, rounded-full)
- Right: "Sell on Bazaar" button, cart icon with badge, wishlist icon, user avatar
- Background: `bg-[#0a0f0a]/95 backdrop-blur-xl border-b border-white/[0.07]`

**2. Category Bar** (horizontal scroll, no scrollbar)
- Chips: All, Electronics, Fashion, Home, Food, Art & Crafts, Beauty, Woodwork, Livestock, Property, Books
- Active chip: `bg-green-600 text-white`
- Inactive: `border border-white/10 text-gray-400 hover:border-green-500`
- Background: `bg-[#12181b] border-b border-white/[0.07]`

**3. City Filter Bar** ← MOST IMPORTANT UI FEATURE
- Background: `bg-[#181f18] border-b border-white/[0.07]`
- Left label: `📍 AJK Cities:` in muted text
- Then scrollable row of city chips
- Cities grouped by district with a small divider: `— Poonch —`
- Order: All AJK → Poonch group → Bagh group → Muzaffarabad group → Mirpur group → Kotli group → Bhimber → Sudhanoti → Haveli → Neelum
- Active chip style: `bg-green-600/15 border border-green-500 text-green-400 font-medium`
- When a city is active: show a thin green banner below saying "Showing products from [City Name]" with an X button to clear
- Clicking a city → scrolls to product grid and filters it

**4. Hero Section**
- Tag pill: "🏔️ Azad Jammu & Kashmir's Own Marketplace"
- H1: "Buy & Sell Anything in **AJK** — **Locally**" (AJK in green, Locally in amber)
- Subtext: short paragraph about the platform
- Two buttons: "Open My Shop Free" (green solid) + "Browse Products" (outline)
- Stats row: 8K+ Sellers, 50K+ Products, 10 Districts, 4.9★ Rating
- Background: subtle radial gradient glow (green, very faint)

**5. Trust Bar**
- Dark background strip
- Items: ✓ AJK Verified Sellers, ✓ Local Delivery, ✓ WhatsApp Contact, ✓ Secure Payments, ✓ AJK Support Team

**6. Promo Banners** (2-column grid)
- Left: "Local Handmade Crafts — Authentic AJK woodwork, embroidery & art"
- Right: "Start Selling in AJK — Free shop for every seller in all 10 districts"

**7. Top AJK Shops** (horizontal scroll row)
- 6 shop cards side by side
- Each card: emoji avatar, shop name, category, city (with pin icon in green), rating + sold count, verified badge

**8. Products Section**
- Section title "All Products" + sort dropdown (Sort by / Price ↑ / Price ↓ / Top Rated / Newest)
- Result count when filtered (e.g. "12 products in Rawalakot")
- Responsive grid: `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3`

**9. Seller CTA Section**
- Dark card with rocket icon
- Title: "Sell Anything in AJK — 100% Free"
- 3 step cards: Create Shop → List Products → Get Orders
- Big green gradient button: "Open My Free Shop in AJK"

**10. Footer**
- 4 columns: Brand description, Districts list, Sell links, Help links
- Bottom bar: copyright + social icons (Facebook, Instagram, WhatsApp, YouTube)

---

### Product Card  `src/components/marketplace/ProductCard.tsx`

```
┌─────────────────────────────┐
│  [Sale]      [Heart ♡]      │  ← badges top corners
│                             │
│         Product emoji       │  ← 172px height image area
│         or image            │
│                             │
│  [📍 Rawalakot]             │  ← city badge, bottom-left of image
├─────────────────────────────┤
│  🏪 Shop Name               │  ← 11px muted
│  Product Name (2 lines max) │  ← 14px font-medium
│  ★★★★★  4.9 (47 reviews)   │  ← gold stars, 11px count
│  Rs. 3,500  ~~Rs. 4,500~~  │  ← price + old price + % off
├─────────────────────────────┤
│  [Add to Cart 🛒] [WhatsApp]│  ← full-width cart btn + WA icon
└─────────────────────────────┘
```

---

### Product Detail Page  `src/app/products/[slug]/page.tsx`

- **Server component** — fetch product from Supabase on the server
- `generateMetadata()` function returning:
  ```
  title: "Buy [Product Name] in [City] AJK | KashmirBazaar"
  description: "[Product name] available in [City], Azad Kashmir. Shop from [Shop Name] on KashmirBazaar — AJK's trusted local marketplace."
  ```
- Layout: product image left | details right
- Details: shop info card, product name, stars, price with discount, description, attributes grid (from JSONB), tags
- Quantity selector, "Add to Cart" button, "Order via WhatsApp" button (green, prominent)
- Wishlist + Share buttons below

---

### Seller Dashboard  `src/app/seller/dashboard/page.tsx`

- Protected route — redirect to `/auth/login` if not logged in
- Stats row: Total Products, Total Orders, This Month's Orders, Shop Status
- Product list table: image, name, price, city, status toggle, edit/delete
- "Add Product" modal/form:
  - Name, description, price, old price (optional)
  - Category dropdown (from CATEGORIES constant)
  - City dropdown (from AJK_DISTRICTS — grouped by district)
  - Image upload (Cloudinary — multiple images)
  - Attributes (dynamic key-value rows, add/remove)
  - Tags input

---

### Auth Pages

**Login** `src/app/auth/login/page.tsx`
- Dark card centered on page
- Email + password fields
- "Login" button (green)
- Link to register
- Social: "Continue with Google"

**Register** `src/app/auth/register/page.tsx`
- Name, email, password fields
- Role selector: "I want to Buy" / "I want to Sell" (toggle)
- City dropdown (AJK cities)
- WhatsApp number
- "Create Account" button

---

## KEY UTILITY FUNCTIONS

### `src/lib/utils.ts`
```typescript
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return `Rs. ${price.toLocaleString('en-PK')}`
}

export function calcDiscount(price: number, oldPrice: number): number {
  return Math.round((1 - price / oldPrice) * 100)
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-').trim()
}
```

### `src/lib/whatsapp.ts`
```typescript
export function whatsappOrderURL(product: Product, shop: Shop, qty: number): string {
  const msg = `Assalam o Alaikum! I want to order from *KashmirBazaar*:\n\n*Product:* ${product.name}\n*Qty:* ${qty}\n*Total:* Rs. ${(product.price * qty).toLocaleString()}\n\nPlease confirm availability.`
  return `https://wa.me/${shop.whatsapp?.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`
}
```

### `src/hooks/useCart.ts` — Zustand store
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
// Store: items[], addItem, removeItem, updateQuantity, clearCart, totalItems(), totalPrice()
// Persist to localStorage with key 'kashmirbazaar-cart'
```

---

## SEO RULES — APPLY TO EVERY PAGE

Every page must have `generateMetadata()` that returns:

```typescript
{
  title: '[Page specific] | KashmirBazaar — AJK Online Marketplace',
  description: '[Relevant description mentioning AJK, city name, and product type]',
  keywords: ['KashmirBazaar', 'AJK online shopping', 'Azad Kashmir', city, category],
  openGraph: {
    title: '...',
    description: '...',
    url: 'https://kashmerbazaar.pk/...',
    siteName: 'KashmirBazaar',
    locale: 'en_PK',
    type: 'website',
  }
}
```

URL structure:
- `/products/organic-honey-bagh` — product pages
- `/shops/bagh-organics` — shop pages
- `/rawalakot` — city landing pages
- `/rawalakot/food` — city + category pages

---

## ENVIRONMENT VARIABLES

Create `.env.local.example` with:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## PACKAGE.JSON — USE THESE EXACT VERSIONS

```json
{
  "name": "kashmirbazaar",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "postbuild": "next-sitemap"
  },
  "dependencies": {
    "next": "14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "@supabase/supabase-js": "^2.43.0",
    "@supabase/ssr": "^0.4.0",
    "zustand": "^4.5.0",
    "next-cloudinary": "^6.9.0",
    "react-hook-form": "^7.51.0",
    "@hookform/resolvers": "^3.4.0",
    "zod": "^3.23.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.3.0",
    "lucide-react": "^0.378.0",
    "date-fns": "^3.6.0",
    "next-sitemap": "^4.2.3",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-toast": "^1.1.5",
    "@radix-ui/react-slot": "^1.0.2"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/node": "^20.12.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "tailwindcss": "^3.4.3",
    "postcss": "^8.4.38",
    "autoprefixer": "^10.4.19",
    "eslint": "^8.57.0",
    "eslint-config-next": "14.2.0"
  }
}
```

---

## BUILD ORDER — FOLLOW THIS EXACTLY

Build files in this order. Do not skip steps.

```
1.  package.json
2.  tsconfig.json
3.  next.config.js
4.  tailwind.config.ts
5.  src/app/globals.css
6.  .env.local.example
7.  .gitignore
8.  src/types/index.ts
9.  supabase/migrations/001_initial_schema.sql
10. src/lib/supabase/client.ts
11. src/lib/supabase/server.ts
12. src/lib/utils.ts
13. src/lib/whatsapp.ts
14. src/hooks/useCart.ts
15. src/components/layout/Navbar.tsx
16. src/components/layout/Footer.tsx
17. src/components/layout/CategoryBar.tsx
18. src/components/marketplace/CityFilterBar.tsx
19. src/components/marketplace/ProductCard.tsx
20. src/components/marketplace/ProductGrid.tsx
21. src/components/marketplace/ShopCard.tsx
22. src/components/marketplace/ShopsRow.tsx
23. src/components/marketplace/HeroBanner.tsx
24. src/components/marketplace/TrustBar.tsx
25. src/components/marketplace/PromoBanners.tsx
26. src/components/marketplace/CartSidebar.tsx
27. src/components/marketplace/ProductModal.tsx
28. src/components/marketplace/SellerCTA.tsx
29. src/app/layout.tsx
30. src/app/page.tsx
31. src/app/products/page.tsx
32. src/app/products/[slug]/page.tsx
33. src/app/shops/page.tsx
34. src/app/shops/[slug]/page.tsx
35. src/app/auth/login/page.tsx
36. src/app/auth/register/page.tsx
37. src/app/seller/page.tsx
38. src/app/seller/dashboard/page.tsx
39. src/app/[city]/page.tsx
40. src/app/api/products/route.ts
41. src/app/api/shops/route.ts
42. src/app/api/orders/route.ts
43. next-sitemap.config.js
```

---

## DONE CHECKLIST

The project is complete when ALL of these work:

- [ ] `npm run dev` starts with no errors
- [ ] Homepage loads with hero, city filter bar, product grid, shops row
- [ ] Clicking a city chip filters the product grid to that city
- [ ] Clicking a category chip filters the product grid
- [ ] Product detail page `/products/[slug]` has correct SEO title
- [ ] "Order via WhatsApp" opens WhatsApp with a pre-filled message
- [ ] Seller can register, create a shop, and add a product
- [ ] Cart sidebar opens, items add/remove correctly
- [ ] Login and register forms work with Supabase Auth
- [ ] `npm run build` completes with zero TypeScript errors
- [ ] Mobile layout works at 375px width (2-column product grid)

---

## START COMMAND

After reading this file, run:

```bash
npm install
npm run dev
```

Then build every file in the Build Order above.
