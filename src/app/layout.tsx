import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'
import Footer from '@/components/layout/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'KashmirBazaar — AJK Online Marketplace | Buy & Sell in Azad Kashmir',
  description:
    'KashmirBazaar is AJK\'s own online marketplace. Buy and sell products from all 10 districts of Azad Jammu & Kashmir including Rawalakot, Mirpur, Muzaffarabad, Bagh and more.',
  keywords: ['KashmirBazaar', 'AJK online shopping', 'Azad Kashmir marketplace', 'Rawalakot online', 'Mirpur shopping', 'AJK sellers'],
  openGraph: {
    title: 'KashmirBazaar — AJK Online Marketplace',
    description: 'Buy & Sell Locally in Azad Jammu & Kashmir',
    url: 'https://kashmerbazaar.pk',
    siteName: 'KashmirBazaar',
    locale: 'en_PK',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="bg-[#0a0f0a] text-[#eef4ee] font-body antialiased">
        {children}
        <Footer />
      </body>
    </html>
  )
}
