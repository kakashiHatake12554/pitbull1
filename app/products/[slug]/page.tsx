import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { Breadcrumbs } from '@/components/layout/breadcrumbs'
import { SectionHeading } from '@/components/layout/section-heading'
import { ImageGallery } from '@/components/shared/image-gallery'
import { ProductCard } from '@/components/shop/product-card'
import { ProductPurchase } from '@/components/shop/product-purchase'
import { getCategoryBySlug, getProductBySlug, getProducts, getRelatedProducts } from '@/lib/api'
import { approvedReviews } from '@/lib/db/site'
import { formatUSD } from '@/lib/format'

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Product not found' }
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: product.description, url: `/products/${product.slug}`, images: [product.images[0].src] },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()
  const category = await getCategoryBySlug(product.category)
  const reviews = await approvedReviews(product.id)
  const related = await getRelatedProducts(product, 4)
  const onSale = product.previousPrice !== undefined && product.previousPrice > product.price

  return (
    <>
      <div className="container-page py-8 md:py-12">
        <Breadcrumbs
          items={[
            { label: 'Shop', href: '/shop' },
            ...(category ? [{ label: category.name, href: `/shop/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ImageGallery images={product.images} label={`Images of ${product.name}`}>
            {onSale && (
              <span className="absolute left-3 top-3 rounded-sm bg-accent px-2 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                Sale
              </span>
            )}
          </ImageGallery>

          <div className="flex flex-col gap-7 lg:py-4">
            <div className="flex flex-col gap-3">
              {category && (
                <Link href={`/shop/${category.slug}`} className="eyebrow self-start hover:underline">
                  {category.name}
                </Link>
              )}
              <h1 className="text-balance text-4xl font-bold text-foreground md:text-5xl">{product.name}</h1>
              <p className="flex items-baseline gap-3 text-2xl">
                <span className="font-semibold tabular-nums">{formatUSD(product.price)}</span>
                {onSale && (
                  <span className="text-lg text-muted-foreground line-through tabular-nums">
                    <span className="sr-only">Previously </span>
                    {formatUSD(product.previousPrice!)}
                  </span>
                )}
              </p>
              <p className={product.inStock ? 'text-sm font-medium text-success' : 'text-sm font-medium text-destructive'}>
                {product.inStock ? 'In stock' : 'Currently out of stock'}
              </p>
            </div>

            <p className="text-pretty leading-relaxed text-foreground/85">{product.description}</p>

            <ProductPurchase product={product} />

            {product.details && product.details.length > 0 && (
              <div className="flex flex-col gap-3 border-t border-border pt-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Details</h2>
                <ul className="flex flex-col gap-2">
                  {product.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className="text-xs leading-relaxed text-muted-foreground">
              Shipping costs and delivery times will be confirmed by the business.{' '}
              <Link href="/shipping" className="underline underline-offset-4">
                Shipping policy
              </Link>
            </p>
          </div>
        </div>
      </div>

      {reviews.length > 0 && (
        <section aria-labelledby="product-reviews" className="container-page flex flex-col gap-4 pb-16">
          <h2 id="product-reviews" className="text-3xl font-bold">Reviews</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {reviews.map((r) => (
              <li key={r.id} className="rounded-lg border border-border bg-card p-5">
                <p aria-label={`${r.rating} out of 5 stars`} className="text-primary">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
                <p className="mt-2 text-sm leading-relaxed">{r.text}</p>
                <p className="mt-2 text-xs text-muted-foreground">{r.name}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-products" className="border-t border-border bg-card">
          <div className="container-page flex flex-col gap-10 py-16 md:py-20">
            <SectionHeading id="related-products" eyebrow="You may also like" title="Related products" />
            <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.id} className="flex">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
