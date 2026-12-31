import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function EmptyCart({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-4 px-6 py-14 text-center', className)}>
      <span className="flex size-14 items-center justify-center rounded-full bg-muted">
        <ShoppingBag className="size-6 text-primary" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="font-display text-lg font-semibold">Your cart is empty</p>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          Browse collars, harnesses, toys and more, chosen with American Pit Bull Terriers in mind.
        </p>
      </div>
      <Link href="/shop" onClick={onNavigate} className={cn(buttonVariants({ size: 'xl' }))}>
        Shop accessories
      </Link>
    </div>
  )
}
