import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { FaqAccordion } from '@/components/faq/faq-accordion'
import { faqGroups } from '@/data/faq'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about American Pit Bull Terrier puppy adoption, shopping, shipping and responsible ownership.',
  alternates: { canonical: '/faq' },
}

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Help"
        title="Frequently asked questions"
        description="Answers about adoption, shopping and caring for your American Pit Bull Terrier."
        crumbs={[{ label: 'FAQ' }]}
      />
      <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-12">
        <nav aria-label="FAQ sections" className="lg:col-span-3">
          <ul className="flex gap-2 overflow-x-auto lg:sticky lg:top-28 lg:flex-col">
            {faqGroups.map((g) => (
              <li key={g.id} className="shrink-0">
                <a href={`#${g.id}`} className="flex h-10 items-center rounded-md px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-14 lg:col-span-9">
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="flex scroll-mt-28 flex-col gap-5">
              <h2 id={`${g.id}-title`} className="text-2xl font-bold text-foreground">
                {g.title}
              </h2>
              <FaqAccordion items={g.items} />
            </section>
          ))}
          <p className="text-sm text-muted-foreground">
            Can’t find what you’re looking for?{' '}
            <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">
              Contact us
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  )
}
