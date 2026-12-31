'use client'

import Link from 'next/link'
import { PuppyCard } from '@/components/puppies/puppy-card'
import { ProductCard } from '@/components/shop/product-card'
import { buttonVariants } from '@/components/ui/button'
import { useWishlist } from '@/components/wishlist/wishlist-provider'
import type { Product, Puppy } from '@/lib/types'

export function WishlistView({ puppies, products }: { puppies: Puppy[]; products: Product[] }) {
  const { items } = useWishlist()
  const savedPuppies = puppies.filter((p) => items.includes(`puppy:${p.slug}`))
  const savedProducts = products.filter((p) => items.includes(`product:${p.slug}`))

  if (!savedPuppies.length && !savedProducts.length) {
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <p className="text-muted-foreground">Nothing saved yet. Tap the heart on a puppy or product to keep it here.</p>
        <Link href="/puppies" className={buttonVariants({ size: 'xl' })}>
          Meet the puppies
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-14">
      {savedPuppies.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="text-3xl">Puppies</h2>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {savedPuppies.map((p) => (
              <li key={p.id}>
                <PuppyCard puppy={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {savedProducts.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="text-3xl">Products</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {savedProducts.map((p) => (
              <li key={p.id} className="flex">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
