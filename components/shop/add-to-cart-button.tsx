'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Check, ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'
import { Button, buttonVariants } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-provider'
import { cn } from '@/lib/utils'
import type { Product } from '@/lib/types'

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  selectedOptions?: Record<string, string>
  className?: string
  size?: 'default' | 'xl'
  openDrawer?: boolean
}

export function AddToCartButton({
  product,
  quantity = 1,
  selectedOptions,
  className,
  size = 'default',
  openDrawer = false,
}: AddToCartButtonProps) {
  const { addItem, setDrawerOpen } = useCart()
  const [added, setAdded] = useState(false)

  if (!product.inStock) {
    return (
      <Button disabled variant="outline" size={size} className={cn('w-full', size === 'default' && 'h-10', className)}>
        Out of stock
      </Button>
    )
  }

  // Products with options need a choice, so cards link to the product page instead.
  if (product.options?.length && !selectedOptions) {
    return (
      <Link
        href={`/products/${product.slug}`}
        className={cn(buttonVariants({ variant: 'outline', size }), 'relative z-10 w-full', size === 'default' && 'h-10', className)}
      >
        Choose options<span className="sr-only"> for {product.name}</span>
      </Link>
    )
  }

  function handleClick() {
    addItem(product, quantity, selectedOptions ?? {})
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1800)
    if (openDrawer) {
      setDrawerOpen(true)
    } else {
      toast.success(`${product.name} added to cart`, {
        action: { label: 'View cart', onClick: () => setDrawerOpen(true) },
      })
    }
  }

  return (
    <Button
      type="button"
      onClick={handleClick}
      size={size}
      className={cn('relative z-10 w-full', size === 'default' && 'h-10', className)}
      aria-live="polite"
    >
      {added ? <Check aria-hidden="true" /> : <ShoppingBag aria-hidden="true" />}
      {added ? 'Added' : 'Add to cart'}
      <span className="sr-only"> {product.name}</span>
    </Button>
  )
}
