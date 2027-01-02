import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { NewsletterForm } from '@/components/forms/newsletter-form'
import { ReviewForm } from '@/components/forms/review-form'
import { Hero } from '@/components/home/hero'
import { IntroSection } from '@/components/home/intro-section'
import { ShopCategories } from '@/components/home/shop-categories'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { ArticleCards } from '@/components/journal/article-cards'
import { SectionHeading } from '@/components/layout/section-heading'
import { PuppyCard } from '@/components/puppies/puppy-card'
import { ProductCard } from '@/components/shop/product-card'
import { getCategories, getFeaturedProducts, getProducts, getPuppies } from '@/lib/api'

const homeCategorySlugs = ['collars-leashes', 'harnesses', 'toys', 'beds', 'feeding', 'grooming', 'clothing', 'training']

function ViewAll({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">
      {children} <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
}

export default async function HomePage() {
  const [puppies, featured, categories, products] = await Promise.all([getPuppies(), getFeaturedProducts(4), getCategories(), getProducts()])
  const available = puppies.filter((p) => p.availability !== 'Adopted').slice(0, 4)

  return (
    <>
      <Hero />
      <IntroSection />

      <section aria-labelledby="puppies-title" className="border-y border-border bg-secondary/60">
        <div className="container-page flex flex-col gap-10 py-16 md:py-24">
          <SectionHeading id="puppies-title" eyebrow="Available now" title="Puppies looking for their people" action={<ViewAll href="/puppies">View all puppies</ViewAll>} />
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {available.map((puppy) => (
              <li key={puppy.id}>
                <PuppyCard puppy={puppy} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="categories-title" className="container-page flex flex-col gap-10 py-16 md:py-24">
        <SectionHeading id="categories-title" eyebrow="The shop" title="Everyday essentials" action={<ViewAll href="/shop">Browse the shop</ViewAll>} />
        <ShopCategories categories={[...categories.filter((c) => homeCategorySlugs.includes(c.slug)), ...categories.filter((c) => !homeCategorySlugs.includes(c.slug))].slice(0, 8)} />
      </section>

      <section aria-labelledby="featured-title" className="container-page flex flex-col gap-10 pb-16 md:pb-24">
        <SectionHeading id="featured-title" eyebrow="Customer favourites" title="Built for strong dogs" action={<ViewAll href="/shop">Shop all</ViewAll>} />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {featured.map((product) => (
            <li key={product.id} className="flex">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <WhyChooseUs />

      <section aria-labelledby="reviews-title" className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
        <SectionHeading id="reviews-title" eyebrow="Reviews" title="Tried something of ours?" description="Tell other owners how it held up." className="md:flex-col md:items-start md:justify-start" />
        <ReviewForm products={products.map((p) => ({ id: p.id, name: p.name }))} />
      </section>

      <section aria-labelledby="journal-title" className="border-t border-border bg-secondary/60">
        <div className="container-page flex flex-col gap-10 py-16 md:py-24">
          <SectionHeading id="journal-title" eyebrow="The journal" title="Care guides and stories" action={<ViewAll href="/journal">Read the journal</ViewAll>} />
          <ArticleCards />
        </div>
      </section>

      <section aria-labelledby="news-title" className="container-page flex flex-col items-center gap-5 py-16 text-center md:py-20">
        <h2 id="news-title" className="text-4xl">Be first to hear about new puppies</h2>
        <p className="max-w-md text-muted-foreground">New arrivals and practical care advice, now and then.</p>
        <NewsletterForm id="home-newsletter" />
      </section>
    </>
  )
}
