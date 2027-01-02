import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { CartProvider } from '@/components/cart/cart-provider'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteOnly } from '@/components/layout/site-only'
import { SiteFooter } from '@/components/layout/site-footer'
import { Toaster } from '@/components/ui/sonner'
import { WishlistProvider } from '@/components/wishlist/wishlist-provider'
import { siteConfig } from '@/data/site'
import { getSearchIndex } from '@/lib/api'
import { siteContent } from '@/lib/db/site'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-cormorant', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Puppies & Dog Accessories`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  generator: 'v0.app',
  applicationName: siteConfig.name,
  keywords: ['American Pit Bull Terrier', 'Pit Bull puppies', 'puppy adoption', 'dog accessories', 'dog harness', 'dog collars'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Puppies & Dog Accessories`,
    description: siteConfig.description,
    url: '/',
    locale: 'en_US',
    images: [{ url: siteConfig.ogImage, width: 1344, height: 756, alt: 'American Pit Bull Terrier puppy sitting in a bright living room' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Puppies & Dog Accessories`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#8a4b2a',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${dmSans.variable} ${cormorant.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <CartProvider>
        <WishlistProvider>
          <SiteOnly>
            <SiteHeader searchIndex={await getSearchIndex()} announcement={(await siteContent()).announcement} />
          </SiteOnly>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteOnly>
            <SiteFooter />
            <CartDrawer />
          </SiteOnly>
          <Toaster position="bottom-center" />
        </WishlistProvider>
        </CartProvider>
        {process.env.NODE_ENV === 'production' && (
          <SiteOnly>
            <Analytics />
          </SiteOnly>
        )}
      </body>
    </html>
  )
}
