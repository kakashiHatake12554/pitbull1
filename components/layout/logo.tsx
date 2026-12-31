import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false, onClick }: { className?: string; inverted?: boolean; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="American Pitbull Terrier, home"
      className={cn('inline-flex flex-col items-start leading-none', className)}
    >
      <span
        className={cn(
          'font-display text-[1.35rem] tracking-[-0.01em] sm:text-2xl',
          inverted ? 'text-primary-foreground' : 'text-primary',
        )}
      >
        American Pitbull
        <span className="block">Terrier</span>
      </span>
    </Link>
  )
}
