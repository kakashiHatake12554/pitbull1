import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about American Pitbull Terrier: our focus on a single breed, our approach to puppy adoption and the accessories we offer.',
  alternates: { canonical: '/about' },
}

const principles = [
  {
    title: 'Focused on one breed',
    body: 'American Pit Bull Terriers are loyal, affectionate and athletic. Focusing on them alone lets us offer relevant guidance and products.',
  },
  {
    title: 'Responsible ownership first',
    body: 'We encourage every family to plan for training, socialisation, exercise and veterinary care before bringing a puppy home.',
  },
  {
    title: 'Thoughtful adoption',
    body: 'Adoption starts with an enquiry and a conversation, so each puppy can go to a home that suits them.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Devoted to the American Pit Bull Terrier"
        description="A specialist home for American Pit Bull Terrier puppies and the accessories that help them thrive."
        crumbs={[{ label: 'About Us' }]}
      />

      <section aria-labelledby="story-title" className="container-page py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Who we are</p>
            <h2 id="story-title" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
              A brand built around one remarkable breed
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              American Pitbull Terrier brings together two things: individual puppies looking for responsible, loving
              homes, and an online shop of accessories chosen for the breed’s strength, energy and short coat.
            </p>
            <p className="rounded-lg border border-dashed border-input bg-card p-5 text-sm leading-relaxed text-muted-foreground">
              [Business story to be provided: how the business started, who runs it and where it is based. This
              placeholder should be replaced with details supplied by the business.]
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
            <Image
              src="/images/owner-lifestyle.jpg"
              alt="A woman sitting on porch steps with her adult American Pit Bull Terrier"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="philosophy-title" className="bg-primary text-primary-foreground">
        <div className="container-page flex flex-col gap-12 py-20 md:py-24">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Our philosophy</p>
            <h2 id="philosophy-title" className="text-balance text-3xl font-bold md:text-4xl">
              What guides everything we do
            </h2>
          </div>
          <ul className="grid gap-10 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="flex flex-col gap-3 border-t border-primary-foreground/20 pt-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="leading-relaxed text-primary-foreground/75">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="offer-title" className="container-page py-20 md:py-28">
        <h2 id="offer-title" className="sr-only">
          What we offer
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-lg bg-card ring-1 ring-border">
            <div className="relative aspect-[16/10] bg-muted">
              <Image src="/images/puppies/rosie-2.jpg" alt="A buckskin puppy being held gently" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-foreground">Our adoption approach</h3>
              <p className="leading-relaxed text-muted-foreground">
                Every listing represents an individual puppy with their own personality. We share the information we
                have, invite questions, and treat every enquiry as the start of a conversation rather than a
                transaction.
              </p>
              <Link href="/puppies" className={cn(buttonVariants({ size: 'xl' }), 'mt-auto self-start')}>
                Available puppies
              </Link>
            </div>
          </article>
          <article className="flex flex-col overflow-hidden rounded-lg bg-card ring-1 ring-border">
            <div className="relative aspect-[16/10] bg-muted">
              <Image src="/images/shop-banner.jpg" alt="A flat lay of dog accessories" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-foreground">Our accessories shop</h3>
              <p className="leading-relaxed text-muted-foreground">
                From a puppy’s first harness to a supportive bed, our shop focuses on durable, comfortable products for
                strong, active dogs.
              </p>
              <Link href="/shop" className={cn(buttonVariants({ size: 'xl', variant: 'outline' }), 'mt-auto self-start')}>
                Visit the shop
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
