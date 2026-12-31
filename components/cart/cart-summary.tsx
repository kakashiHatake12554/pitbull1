import { formatUSD } from '@/lib/format'

export function CartSummary({ subtotal }: { subtotal: number }) {
  return (
    <dl className="flex flex-col gap-3 text-sm">
      <div className="flex items-center justify-between">
        <dt className="text-muted-foreground">Subtotal</dt>
        <dd className="font-medium tabular-nums">{formatUSD(subtotal)}</dd>
      </div>
      <div className="flex items-center justify-between">
        <dt className="text-muted-foreground">Shipping</dt>
        <dd className="text-muted-foreground">To be confirmed</dd>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-3">
        <dt className="font-display text-base font-semibold">Total</dt>
        <dd className="font-display text-base font-semibold tabular-nums">{formatUSD(subtotal)}</dd>
      </div>
    </dl>
  )
}
