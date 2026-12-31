import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function IntroSection() {
  return (
    <section aria-labelledby="intro-title" className="container-page grid items-center gap-10 py-16 md:grid-cols-2 md:py-24 lg:gap-20">
      <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted md:aspect-[4/5]">
        <Image
          src="/images/owner-lifestyle.jpg"
          alt="An American Pit Bull Terrier leaning against its owner on porch steps"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex max-w-lg flex-col items-start gap-5">
        <p className="eyebrow">Welcome</p>
        <h2 id="intro-title" className="text-balance text-4xl md:text-5xl">
          One breed, and everything that comes with it.
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          We only work with American Pit Bull Terriers. Get to know the puppies looking for homes, and find collars,
          harnesses, beds and everyday kit for the dogs they become.
        </p>
        <Link href="/about" className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">
          Read our story <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
