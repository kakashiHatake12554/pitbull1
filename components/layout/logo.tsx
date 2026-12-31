import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false, onClick }: { className?: string; inverted?: boolean; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="American Pitbull Terrier, home"
      className={cn('inline-flex items-center gap-2 leading-none sm:gap-3', className)}
    >
      <Image src="/logo-shield.png" alt="" width={64} height={64} priority className="size-11 shrink-0 lg:size-16" />
      <span
        className={cn(
          'font-display text-center text-base leading-[1.1] tracking-[-0.01em] sm:text-2xl sm:leading-[1.1]',
          inverted ? 'text-primary-foreground' : 'text-primary',
        )}
      >
        American Pitbull
        <span className="block">Terrier</span>
      </span>
    </Link>
  )
}
