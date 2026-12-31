import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/page-header'
import { WishlistView } from '@/components/wishlist/wishlist-view'
import { getProducts, getPuppies } from '@/lib/api'

export const metadata: Metadata = { title: 'Wishlist', robots: { index: false, follow: true } }

export default async function WishlistPage() {
  const [puppies, products] = await Promise.all([getPuppies(), getProducts()])
  return (
    <>
      <PageHeader title="Your wishlist" description="Saved in this browser only." crumbs={[{ label: 'Wishlist' }]} />
      <div className="container-page py-12 md:py-16">
        <WishlistView puppies={puppies} products={products} />
      </div>
    </>
  )
}
