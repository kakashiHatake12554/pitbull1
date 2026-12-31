'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useCart } from '@/components/cart/cart-provider'
import { CartItem } from '@/components/cart/cart-item'
import { CartSummary } from '@/components/cart/cart-summary'
import { EmptyCart } from '@/components/cart/empty-cart'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CartPageView() {
  const { items, subtotal, itemCount, hydrated, clearCart } = useCart()

  if (!hydrated) {
    return (
      <div className="grid gap-10 lg:grid-cols-12" aria-busy="true" aria-label="Loading cart">
        <div className="flex flex-col gap-4 lg:col-span-8">
          {[0, 1].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-lg bg-muted lg:col-span-4" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card">
        <EmptyCart />
      </div>
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <section aria-labelledby="cart-items" className="lg:col-span-8">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 id="cart-items" className="text-lg font-semibold text-foreground">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </h2>
          <button type="button" onClick={clearCart} className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-destructive hover:underline">
            Clear cart
          </button>
        </div>
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <CartItem key={item.key} item={item} />
          ))}
        </ul>
        <Link href="/shop" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Continue shopping
        </Link>
      </section>
      <aside aria-labelledby="order-summary" className="lg:col-span-4">
        <div className="flex flex-col gap-6 rounded-lg bg-card p-6 ring-1 ring-border lg:sticky lg:top-28">
          <h2 id="order-summary" className="text-lg font-semibold text-foreground">
            Order summary
          </h2>
          <CartSummary subtotal={subtotal} />
          <Link href="/checkout" className={cn(buttonVariants({ size: 'xl' }), 'w-full')}>
            Proceed to checkout
          </Link>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Shipping will be confirmed by the business. Puppy adoption fees are never paid through the cart.
          </p>
        </div>
      </aside>
    </div>
  )
}
