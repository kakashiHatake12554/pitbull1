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
