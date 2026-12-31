import Image from 'next/image'
import Link from 'next/link'
import { AvailabilityBadge } from '@/components/puppies/availability-badge'
import { WishlistButton } from '@/components/wishlist/wishlist-provider'
import { formatAge, formatUSD } from '@/lib/format'
import type { Puppy } from '@/lib/types'

export function PuppyCard({ puppy, priority = false }: { puppy: Puppy; priority?: boolean }) {
  const meta = [puppy.sex, puppy.ageWeeks ? formatAge(puppy.ageWeeks) : undefined].filter(Boolean)
  const canEnquire = puppy.availability !== 'Adopted'

  return (
    <article className="group relative flex h-full flex-col gap-4">
      <WishlistButton id={`puppy:${puppy.slug}`} name={puppy.name} className="absolute right-3 top-3 z-10" />
      <Link
        href={`/puppies/${puppy.slug}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-sm bg-muted"
        aria-label={`${puppy.name}, view profile`}
      >
        <Image
          src={puppy.images[0].src}
          alt={puppy.images[0].alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, (min-width: 480px) 50vw, 100vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <AvailabilityBadge status={puppy.availability} className="absolute left-3 top-3" />
      </Link>
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-2xl text-foreground">
            <Link href={`/puppies/${puppy.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
              {puppy.name}
            </Link>
          </h3>
          {puppy.adoptionFee !== undefined && (
            <p className="shrink-0 text-sm tabular-nums text-foreground">{formatUSD(puppy.adoptionFee)}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{[puppy.breed, ...meta].join(' · ')}</p>
        <div className="mt-auto flex items-center gap-5 pt-3 text-sm">
          {canEnquire ? (
            <Link
              href={`/adopt?puppy=${puppy.slug}`}
              className="inline-flex h-10 items-center rounded-sm border border-primary px-4 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Enquire<span className="sr-only"> about {puppy.name}</span>
            </Link>
          ) : null}
          <Link href={`/puppies/${puppy.slug}`} className="link-underline text-primary">
            View profile<span className="sr-only"> for {puppy.name}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
