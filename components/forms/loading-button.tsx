import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface LoadingButtonProps {
  loading: boolean
  loadingText: string
  children: React.ReactNode
  className?: string
}

export function LoadingButton({ loading, loadingText, children, className }: LoadingButtonProps) {
  return (
    <Button type="submit" size="xl" disabled={loading} aria-disabled={loading} className={cn('w-full sm:w-auto', className)}>
      {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
      {loading ? loadingText : children}
    </Button>
  )
}
