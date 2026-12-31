import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatusMessageProps {
  variant: 'success' | 'error'
  title: string
  children?: React.ReactNode
  className?: string
}

export function StatusMessage({ variant, title, children, className }: StatusMessageProps) {
  const Icon = variant === 'success' ? CheckCircle2 : AlertTriangle
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex gap-4 rounded-lg border p-5',
        variant === 'success' ? 'border-success/30 bg-success/5' : 'border-destructive/30 bg-destructive/5',
        className,
      )}
    >
      <Icon className={cn('mt-0.5 size-5 shrink-0', variant === 'success' ? 'text-success' : 'text-destructive')} aria-hidden="true" />
      <div className="flex flex-col gap-1.5">
        <p className="font-display font-semibold text-foreground">{title}</p>
        {children && <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </div>
  )
}
