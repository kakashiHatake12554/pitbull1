'use client'

import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MAX_QUANTITY } from '@/components/cart/cart-provider'

interface QuantitySelectorProps {
  value: number
  onChange: (value: number) => void
  label: string
  size?: 'sm' | 'md'
  className?: string
}

export function QuantitySelector({ value, onChange, label, size = 'md', className }: QuantitySelectorProps) {
  const btn = size === 'sm' ? 'size-8' : 'size-11'
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('inline-flex items-center rounded-md border border-input bg-card', className)}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className={cn(btn, 'flex items-center justify-center text-foreground transition-colors hover:bg-muted disabled:opacity-40')}
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <span aria-live="polite" className={cn('min-w-8 text-center text-sm font-semibold tabular-nums')}>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label="Increase quantity"
        className={cn(btn, 'flex items-center justify-center text-foreground transition-colors hover:bg-muted disabled:opacity-40')}
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
