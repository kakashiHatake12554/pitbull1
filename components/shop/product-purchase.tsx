'use client'

import { useState } from 'react'
import { AddToCartButton } from '@/components/shop/add-to-cart-button'
import { QuantitySelector } from '@/components/shop/quantity-selector'
import { cn } from '@/lib/utils'
import type { Product } from '@/lib/types'

export function ProductPurchase({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries((product.options ?? []).map((o) => [o.name, o.values[0]])),
  )

  return (
    <div className="flex flex-col gap-6">
      {product.options?.map((option) => (
        <fieldset key={option.name} className="flex flex-col gap-3">
          <legend className="mb-3 text-sm font-medium">
            {option.name}: <span className="font-semibold">{selected[option.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const id = `${product.id}-${option.name}-${value}`.replace(/\s+/g, '-')
              const checked = selected[option.name] === value
              return (
                <div key={value}>
                  <input
                    type="radio"
                    id={id}
                    name={`${product.id}-${option.name}`}
                    value={value}
                    checked={checked}
                    onChange={() => setSelected((s) => ({ ...s, [option.name]: value }))}
                    className="peer sr-only"
                  />
                  <label
                    htmlFor={id}
                    className={cn(
                      'flex min-h-11 min-w-14 cursor-pointer items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2',
                      checked ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-card hover:border-primary/60',
                    )}
                  >
                    {value}
                  </label>
                </div>
              )
            })}
          </div>
        </fieldset>
      ))}

      <div className="flex flex-col gap-3 sm:flex-row">
        {product.inStock && (
          <QuantitySelector value={quantity} onChange={setQuantity} label={`Quantity of ${product.name}`} className="self-start" />
        )}
        <AddToCartButton
          product={product}
          quantity={quantity}
          selectedOptions={selected}
          size="xl"
          openDrawer
          className="sm:flex-1"
        />
      </div>
    </div>
  )
}
