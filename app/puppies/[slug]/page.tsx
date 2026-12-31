import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Info } from 'lucide-react'
import { Breadcrumbs } from '@/components/layout/breadcrumbs'
import { SectionHeading } from '@/components/layout/section-heading'
import { ImageGallery } from '@/components/shared/image-gallery'
import { AvailabilityBadge } from '@/components/puppies/availability-badge'
import { PuppyCard } from '@/components/puppies/puppy-card'
import { buttonVariants } from '@/components/ui/button'
import { getPuppies, getPuppyBySlug, getRelatedPuppies } from '@/lib/api'
import { formatAge, formatUSD } from '@/lib/format'
import { cn } from '@/lib/utils'

export async function generateStaticParams() {
  const puppies = await getPuppies()
  return puppies.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const puppy = await getPuppyBySlug(slug)
  if (!puppy) return { title: 'Puppy not found' }
  const title = `${puppy.name}, American Pit Bull Terrier Puppy`
  return {
    title,
    description: puppy.description,
    alternates: { canonical: `/puppies/${puppy.slug}` },
    openGraph: { title, description: puppy.description, url: `/puppies/${puppy.slug}`, images: [puppy.images[0].src] },
  }
}

export default async function PuppyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const puppy = await getPuppyBySlug(slug)
  if (!puppy) notFound()

  const related = await getRelatedPuppies(puppy.slug, 4)
  const facts = [
    { label: 'Breed', value: puppy.breed },
    puppy.sex && { label: 'Sex', value: puppy.sex },
    puppy.ageWeeks !== undefined && { label: 'Age', value: formatAge(puppy.ageWeeks) },
    puppy.coatColor && { label: 'Coat', value: puppy.coatColor },
    puppy.eyeColor && { label: 'Eyes', value: puppy.eyeColor },
    { label: 'Availability', value: puppy.availability },
  ].filter(Boolean) as { label: string; value: string }[]

  const canEnquire = puppy.availability !== 'Adopted'

  return (
    <>
      <div className="container-page py-8 md:py-12">
        <Breadcrumbs items={[{ label: 'Available Puppies', href: '/puppies' }, { label: puppy.name }]} />

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ImageGallery images={puppy.images} label={`Photos of ${puppy.name}`} aspect="portrait">
            <AvailabilityBadge status={puppy.availability} className="absolute left-3 top-3 shadow-sm" />
          </ImageGallery>

          <div className="flex flex-col gap-8 lg:py-4">
            <div className="flex flex-col gap-3">
              <p className="eyebrow">{puppy.breed}</p>
              <h1 className="text-5xl font-extrabold text-foreground md:text-6xl">{puppy.name}</h1>
              {puppy.adoptionFee !== undefined && (
                <p className="text-lg">
                  <span className="text-muted-foreground">Adoption fee </span>
                  <span className="font-semibold tabular-nums">{formatUSD(puppy.adoptionFee)}</span>
                </p>
              )}
            </div>

            <p className="text-pretty text-lg leading-relaxed text-foreground/85">{puppy.description}</p>

            {puppy.personality && puppy.personality.length > 0 && (
              <div className="flex flex-col gap-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Personality</h2>
                <ul className="flex flex-wrap gap-2">
                  {puppy.personality.map((t) => (
                    <li key={t} className="rounded-md bg-secondary px-3 py-1.5 text-sm font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Puppy details</h2>
              <dl className="grid grid-cols-1 divide-y divide-border rounded-lg border border-border bg-card sm:grid-cols-2 sm:divide-y-0">
                {facts.map((f, i) => (
                  <div
                    key={f.label}
                    className={cn('flex flex-col gap-1 px-5 py-4', i > 1 && 'sm:border-t sm:border-border', i % 2 === 1 && 'sm:border-l sm:border-border')}
                  >
                    <dt className="text-xs text-muted-foreground">{f.label}</dt>
                    <dd className="text-sm font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {canEnquire ? (
              <div className="flex flex-col gap-4 rounded-lg bg-primary p-6 text-primary-foreground">
                <div className="flex flex-col gap-1.5">
                  <h2 className="text-xl font-semibold">Interested in {puppy.name}?</h2>
                  <p className="text-sm leading-relaxed text-primary-foreground/80">
                    {puppy.availability === 'Reserved'
                      ? `${puppy.name} is currently reserved. You can still enquire in case plans change.`
                      : `Send an adoption enquiry and tell us a little about your home.`}
                  </p>
                </div>
                <Link href={`/adopt?puppy=${puppy.slug}`} className={cn(buttonVariants({ variant: 'accent', size: 'xl' }), 'w-full sm:w-auto sm:self-start')}>
                  Enquire about {puppy.name}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="flex gap-3 rounded-lg border border-border bg-card p-5 text-sm leading-relaxed">
                <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <p>
                  {puppy.name} has found a home.{' '}
                  <Link href="/puppies" className="font-semibold text-primary underline underline-offset-4">
                    See puppies still looking for families
                  </Link>
                  .
                </p>
              </div>
            )}

            <p className="text-xs leading-relaxed text-muted-foreground">
              Only the information supplied for this listing is shown. Ask about anything else in your enquiry.
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-puppies" className="border-t border-border bg-card">
          <div className="container-page flex flex-col gap-10 py-16 md:py-20">
            <SectionHeading
              id="related-puppies"
              eyebrow="Keep browsing"
              title="Other puppies you may like"
              action={
                <Link href="/puppies" className={cn(buttonVariants({ variant: 'outline', size: 'xl' }))}>
                  All puppies
                </Link>
              }
            />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.id}>
                  <PuppyCard puppy={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
