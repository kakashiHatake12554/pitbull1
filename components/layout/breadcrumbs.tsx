import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Crumb {
  label: string
  href?: string
}

export function Breadcrumbs({ items, className, inverted }: { items: Crumb[]; className?: string; inverted?: boolean }) {
  const all = [{ label: 'Home', href: '/' }, ...items]
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn('flex flex-wrap items-center gap-1.5 text-xs', inverted ? 'text-primary-foreground/80' : 'text-muted-foreground')}>
        {all.map((c, i) => {
          const last = i === all.length - 1
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
              {c.href && !last ? (
                <Link href={c.href} className={cn('hover:underline', inverted ? 'hover:text-primary-foreground' : 'hover:text-foreground')}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={cn('font-medium', inverted ? 'text-primary-foreground' : 'text-foreground')}>
                  {c.label}
                </span>
              )}
              {!last && <ChevronRight className="size-3" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
