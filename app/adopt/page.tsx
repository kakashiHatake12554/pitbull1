import { ResponsibleOwnership } from '@/components/home/responsible-ownership'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { AdoptionForm } from '@/components/puppies/adoption-form'
import { getPuppies } from '@/lib/api'

export const metadata: Metadata = {
  title: 'Puppy Adoption Enquiry',
  description: 'Send an adoption enquiry for an American Pit Bull Terrier puppy and tell us about your home.',
  alternates: { canonical: '/adopt' },
}

const steps = [
  { title: 'Send an enquiry', body: 'Tell us which puppy you’re interested in and a little about your home.' },
  { title: 'We follow up', body: 'The team reviews your enquiry and gets in touch to answer questions.' },
  { title: 'Next steps', body: 'If it’s a good match, the business will explain how adoption proceeds.' },
]

export default async function AdoptPage({ searchParams }: { searchParams: Promise<{ puppy?: string }> }) {
  const { puppy } = await searchParams
  const puppies = await getPuppies()
  const options = puppies
    .filter((p) => p.availability !== 'Adopted')
    .map((p) => ({ slug: p.slug, name: p.name, availability: p.availability }))
  const selected = puppies.find((p) => p.slug === puppy && p.availability !== 'Adopted')

  return (
    <>
      <PageHeader
        eyebrow="Puppy adoption"
        title="Adoption enquiry"
        description="Adoption starts with a conversation. Share a few details and we’ll be in touch about the puppy you’re interested in."
        crumbs={[{ label: 'Available Puppies', href: '/puppies' }, { label: 'Adoption Enquiry' }]}
      />
      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-12">
        <div className="rounded-lg bg-card p-6 ring-1 ring-border md:p-10 lg:col-span-8">
          <AdoptionForm puppies={options} defaultPuppy={selected?.slug} />
        </div>
        <aside className="flex flex-col gap-8 lg:col-span-4">
          {selected && (
            <Link href={`/puppies/${selected.slug}`} className="group flex items-center gap-4 rounded-lg bg-card p-4 ring-1 ring-border hover:ring-primary">
              <span className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
                <Image src={selected.images[0].src} alt="" fill sizes="80px" className="object-cover" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-xs text-muted-foreground">Enquiring about</span>
                <span className="font-display text-lg font-bold text-primary group-hover:underline">{selected.name}</span>
                <span className="text-xs text-muted-foreground">{selected.availability}</span>
              </span>
            </Link>
          )}
          <div className="flex flex-col gap-5">
            <h2 className="text-lg font-semibold text-foreground">How it works</h2>
            <ol className="flex flex-col gap-5">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="rounded-lg bg-secondary p-5 text-sm leading-relaxed text-muted-foreground">
            Adoption fees are never paid through the online shop cart. Any fees will be discussed directly with you.
          </p>
        </aside>
      </div>
      <ResponsibleOwnership />
    </>
  )
}
