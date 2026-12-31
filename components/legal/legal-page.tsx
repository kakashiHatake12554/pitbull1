import { Info } from 'lucide-react'
import { PageHeader } from '@/components/layout/page-header'

export interface LegalSection {
  heading: string
  body: string[]
}

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHeader eyebrow="Policies" title={title} description={intro} crumbs={[{ label: title }]} />
      <div className="container-page py-12 md:py-16">
        <div className="mx-auto flex max-w-3xl flex-col gap-10">
          <div role="note" className="flex gap-3 rounded-lg border border-accent/40 bg-accent/10 p-5 text-sm leading-relaxed">
            <Info className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
            <p>
              This page contains placeholder content for layout purposes. It has not been legally reviewed and must be
              replaced with the business’s own policy before launch.
            </p>
          </div>
          {sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-foreground">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
