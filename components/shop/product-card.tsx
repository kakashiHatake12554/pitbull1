import Image from 'next/image'
import Link from 'next/link'
import { AddToCartButton } from '@/components/shop/add-to-cart-button'
import { WishlistButton } from '@/components/wishlist/wishlist-provider'
import { getCategoryName } from '@/data/categories'
import { formatUSD } from '@/lib/format'
import type { Product } from '@/lib/types'

export function ProductCard({ product }: { product: Product }) {
  const onSale = product.previousPrice !== undefined && product.previousPrice > product.price

  return (
    <article className="group relative flex w-full flex-col gap-4">
      <WishlistButton id={`product:${product.slug}`} name={product.name} className="absolute right-2 top-2 z-10 sm:right-3 sm:top-3" />
      <Link
        href={`/products/${product.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-square overflow-hidden rounded-sm bg-muted"
      >
        <Image
          src={product.images[0].src}
          alt=""
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 flex gap-1.5">
          {onSale && (
            <span className="rounded-sm bg-card px-2 py-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-primary">
              Sale
            </span>
          )}
          {!product.inStock && (
            <span className="rounded-sm bg-primary px-2 py-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-primary-foreground">
              Sold out
            </span>
          )}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-1">
        <p className="text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">{getCategoryName(product.category)}</p>
        <h3 className="text-pretty font-display text-lg leading-snug text-foreground">
          <Link href={`/products/${product.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="flex items-baseline gap-2 text-sm">
          <span className="tabular-nums text-foreground">{formatUSD(product.price)}</span>
          {onSale && (
            <span className="text-muted-foreground line-through tabular-nums">
              <span className="sr-only">Previously </span>
              {formatUSD(product.previousPrice!)}
            </span>
          )}
        </p>
        <div className="mt-auto pt-3">
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  )
}
