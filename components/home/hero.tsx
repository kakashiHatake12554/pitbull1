import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { siteContent } from '@/lib/db/site'
import { cn } from '@/lib/utils'

export async function Hero() {
  const { heroTitle, heroText } = await siteContent()
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-secondary">
      {/* Phones: photo above the text so the puppy stays visible. Wider screens: photo behind it. */}
      <div className="relative aspect-[5/4] w-full md:absolute md:inset-0 md:-z-10 md:aspect-auto">
        <Image
          src="/images/hero.jpg"
          alt="A blue-coated American Pit Bull Terrier puppy sitting on a wooden floor in a sunlit living room"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center]"
        />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--background)_0%,rgb(250_246_240/0.9)_32%,rgb(250_246_240/0)_65%)] md:block" />
      </div>
      <div className="container-page flex flex-col items-start gap-5 py-10 md:min-h-[42rem] md:justify-center md:gap-6">
        <p className="eyebrow">Puppies · Gear · Care</p>
        <h1 id="hero-title" className="max-w-xl text-balance text-5xl leading-[1.02] md:text-7xl">
          {heroTitle}
        </h1>
        <p className="max-w-md leading-relaxed text-muted-foreground md:text-lg">
          {heroText}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/puppies" className={cn(buttonVariants({ size: 'xl' }))}>
            Meet the puppies
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link href="/shop" className={cn(buttonVariants({ size: 'xl', variant: 'subtle' }))}>
            Shop essentials
          </Link>
        </div>
      </div>
    </section>
  )
}
