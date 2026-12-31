import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/page-header'
import { ShopBrowser } from '@/components/shop/shop-browser'
import { getCategories, getProducts } from '@/lib/api'

export const metadata: Metadata = {
  title: 'Shop Dog Accessories',
  description:
    'Shop collars, leashes, harnesses, toys, beds, feeding, grooming, clothing, training and travel accessories chosen for American Pit Bull Terriers.',
  alternates: { canonical: '/shop' },
  openGraph: { title: 'Shop Dog Accessories', url: '/shop', images: ['/images/shop-banner.jpg'] },
}

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  return (
    <>
      <PageHeader
        eyebrow="The shop"
        title="Everyday essentials"
        description="Durable, comfortable gear for American Pit Bull Terriers, from a puppy’s first harness to a well-earned bed."
        crumbs={[{ label: 'Shop' }]}
      />
      <div className="container-page py-10 md:py-16">
        <ShopBrowser products={products} categories={categories} />
      </div>
    </>
  )
}
