import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import '../styles/globals.css'
import Providers from './providers'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://agronet-uk-web.vercel.app'
const DESCRIPTION =
  'AgroNet UK is the farm-to-table marketplace connecting British farms directly with your kitchen. Fresh, traceable, sustainable produce delivered to your door.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AgroNet UK — From UK Farms, To Your Table',
    template: '%s · AgroNet UK',
  },
  description: DESCRIPTION,
  keywords: ['farm to table', 'UK farms', 'local produce', 'organic', 'veg box', 'farmers market', 'sustainable food'],
  applicationName: 'AgroNet UK',
  authors: [{ name: 'AgroNet UK' }],
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'AgroNet UK — From UK Farms, To Your Table',
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'AgroNet UK',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgroNet UK — From UK Farms, To Your Table',
    description: DESCRIPTION,
  },
}

export const viewport = {
  themeColor: '#1A3C2B',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} min-h-screen bg-[#FAF7F2] text-[#2C2C2A]`}>
        <Providers>
          <Navbar />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
