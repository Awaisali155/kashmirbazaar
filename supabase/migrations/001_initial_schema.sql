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
