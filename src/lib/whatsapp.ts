import type { Product, Shop } from '@/types'

export function whatsappOrderURL(product: Product, shop: Shop, qty: number): string {
  const msg = `Assalam o Alaikum! I want to order from *KashmirBazaar*:\n\n*Product:* ${product.name}\n*Qty:* ${qty}\n*Total:* Rs. ${(product.price * qty).toLocaleString()}\n\nPlease confirm availability.`
  return `https://wa.me/${shop.whatsapp?.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`
}

export function whatsappContactURL(shop: Shop): string {
  const msg = `Assalam o Alaikum! I found your shop *${shop.name}* on KashmirBazaar. I'd like to inquire about your products.`
  return `https://wa.me/${shop.whatsapp?.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`
}
