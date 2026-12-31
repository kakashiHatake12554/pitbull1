import { Breadcrumbs, type Crumb } from '@/components/layout/breadcrumbs'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  crumbs: Crumb[]
  children?: React.ReactNode
}

export function PageHeader({ eyebrow, title, description, crumbs, children }: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-secondary/60">
      <div className="container-page flex flex-col items-start gap-4 py-10 md:py-14">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="max-w-3xl text-balance text-4xl text-foreground md:text-6xl">{title}</h1>
        {description && <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{description}</p>}
        {children}
      </div>
    </section>
  )
}
