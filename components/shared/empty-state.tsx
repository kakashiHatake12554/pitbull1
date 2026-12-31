import { SearchX } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description: string
  action?: React.ReactNode
  icon?: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
}

export function EmptyState({ title, description, action, icon: Icon = SearchX }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-5 bg-secondary/60 px-6 py-16 text-center md:py-20">
      <Icon className="size-7 text-primary/70" aria-hidden={true} />
      <div className="flex max-w-sm flex-col gap-2">
        <h2 className="text-2xl text-foreground">{title}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  )
}
