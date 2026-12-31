import { cn } from '@/lib/utils'
import type { PuppyAvailability } from '@/lib/types'

const styles: Record<PuppyAvailability, string> = {
  Available: 'bg-card text-primary',
  Reserved: 'bg-secondary text-primary',
  Adopted: 'bg-primary text-primary-foreground',
}

export function AvailabilityBadge({ status, className }: { status: PuppyAvailability; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.12em]',
        styles[status],
        className,
      )}
    >
      {status === 'Available' && <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />}
      {status}
    </span>
  )
}
