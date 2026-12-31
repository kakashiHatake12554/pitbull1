'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { useCart } from '@/components/cart/cart-provider'
import { QuantitySelector } from '@/components/shop/quantity-selector'
import { formatUSD } from '@/lib/format'
import type { CartItem as CartItemType } from '@/lib/types'

export function CartItem({ item, onNavigate }: { item: CartItemType; onNavigate?: () => void }) {
  const { updateQuantity, removeItem } = useCart()
  const options = Object.entries(item.selectedOptions)

  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/products/${item.slug}`}
        onClick={onNavigate}
        className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-md bg-muted sm:w-24"
      >
        <Image src={item.image.src} alt={item.image.alt} fill sizes="96px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/products/${item.slug}`}
              onClick={onNavigate}
              className="font-display text-sm font-semibold leading-snug hover:underline"
            >
              {item.name}
            </Link>
            {options.length > 0 && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {options.map(([k, v]) => `${k}: ${v}`).join(' · ')}
              </p>
            )}
            <p className="mt-0.5 text-xs text-muted-foreground">{formatUSD(item.unitPrice)} each</p>
          </div>
          <p className="shrink-0 text-sm font-semibold tabular-nums">{formatUSD(item.unitPrice * item.quantity)}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <QuantitySelector
            size="sm"
            value={item.quantity}
            onChange={(q) => updateQuantity(item.key, q)}
            label={`Quantity for ${item.name}`}
          />
          <button
            type="button"
            onClick={() => removeItem(item.key)}
            className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-muted-foreground underline-offset-4 hover:text-destructive hover:underline"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Remove<span className="sr-only"> {item.name}</span>
          </button>
        </div>
      </div>
    </li>
  )
}
