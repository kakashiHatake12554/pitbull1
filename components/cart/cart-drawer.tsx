'use client'

import Link from 'next/link'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { buttonVariants } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-provider'
import { CartItem } from '@/components/cart/cart-item'
import { CartSummary } from '@/components/cart/cart-summary'
import { EmptyCart } from '@/components/cart/empty-cart'
import { cn } from '@/lib/utils'

export function CartDrawer() {
  const { items, itemCount, subtotal, isDrawerOpen, setDrawerOpen } = useCart()
  const close = () => setDrawerOpen(false)

  return (
    <Sheet open={isDrawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent side="right" className="w-full gap-0 bg-background p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-display text-lg font-semibold">Your cart</SheetTitle>
          <SheetDescription>
            {itemCount === 0 ? 'No items yet' : `${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <EmptyCart onNavigate={close} className="my-auto" />
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {items.map((item) => (
                <CartItem key={item.key} item={item} onNavigate={close} />
              ))}
            </ul>
            <div className="flex flex-col gap-4 border-t border-border bg-card px-6 py-5">
              <CartSummary subtotal={subtotal} />
              <div className="flex flex-col gap-2">
                <Link href="/checkout" onClick={close} className={cn(buttonVariants({ size: 'xl' }), 'w-full')}>
                  Checkout
                </Link>
                <Link href="/cart" onClick={close} className={cn(buttonVariants({ size: 'xl', variant: 'outline' }), 'w-full')}>
                  View full cart
                </Link>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
