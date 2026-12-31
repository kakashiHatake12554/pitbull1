import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/page-header'
import { PuppyCard } from '@/components/puppies/puppy-card'
import { ProductCard } from '@/components/shop/product-card'
import { EmptyState } from '@/components/shared/empty-state'
import { inputClass } from '@/components/forms/form-field'
import { getCategoryName, getProducts, getPuppies } from '@/lib/api'

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search American Pit Bull Terrier puppies and dog accessories.',
  robots: { index: false, follow: true },
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams
  const query = q.trim().slice(0, 100)
  const term = query.toLowerCase()
  const matches = (text: string) => ` ${text.toLowerCase().replace(/-/g, ' ')}`.includes(` ${term}`)
  const [puppies, products] = await Promise.all([getPuppies(), getProducts()])

  const puppyResults = term
    ? puppies.filter((p) => matches([p.name, p.coatColor, p.sex, ...(p.personality ?? [])].join(' ')))
    : []
  const productResults = term ? products.filter((p) => matches(`${p.name} ${getCategoryName(p.category)}`)) : []
  const total = puppyResults.length + productResults.length

  return (
    <>
      <PageHeader title={query ? `Results for “${query}”` : 'Search'} crumbs={[{ label: 'Search' }]}>
        <form role="search" action="/search" className="mt-2 flex max-w-xl gap-2">
          <label htmlFor="search-page-input" className="sr-only">
            Search puppies and products
          </label>
          <input id="search-page-input" type="search" name="q" defaultValue={query} placeholder="Search puppies and products" className={inputClass} />
          <button type="submit" className="h-12 shrink-0 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            Search
          </button>
        </form>
        {query && (
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {total} {total === 1 ? 'result' : 'results'}
          </p>
        )}
      </PageHeader>

      <div className="container-page flex flex-col gap-14 py-12 md:py-16">
        {!query ? (
          <EmptyState title="What are you looking for?" description="Search by puppy name, coat color, personality or product name." />
        ) : total === 0 ? (
          <EmptyState title="No results found" description="Try a different word, such as “harness”, “toy” or a puppy’s name." />
        ) : (
          <>
            {puppyResults.length > 0 && (
              <section aria-labelledby="search-puppies" className="flex flex-col gap-6">
                <h2 id="search-puppies" className="text-2xl font-bold text-foreground">
                  Puppies ({puppyResults.length})
                </h2>
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {puppyResults.map((p) => (
                    <li key={p.id}>
                      <PuppyCard puppy={p} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {productResults.length > 0 && (
              <section aria-labelledby="search-products" className="flex flex-col gap-6">
                <h2 id="search-products" className="text-2xl font-bold text-foreground">
                  Products ({productResults.length})
                </h2>
                <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
                  {productResults.map((p) => (
                    <li key={p.id} className="flex">
                      <ProductCard product={p} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </div>
    </>
  )
}
