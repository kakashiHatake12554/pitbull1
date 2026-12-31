'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ProductCard } from '@/components/shop/product-card'
import { EmptyState } from '@/components/shared/empty-state'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Category, Product } from '@/lib/types'

const prices: Record<string, (p: number) => boolean> = {
  'Under $25': (p) => p < 25,
  '$25 to $50': (p) => p >= 25 && p <= 50,
  'Over $50': (p) => p > 50,
}
const control = 'h-10 rounded-md border border-input bg-card px-3 text-base text-foreground sm:text-sm'

export function ShopBrowser({ products, categories, active = '' }: { products: Product[]; categories: Category[]; active?: string }) {
  const [price, setPrice] = useState('')
  const [inStock, setInStock] = useState(false)
  const [onSale, setOnSale] = useState(false)
  const [sort, setSort] = useState('featured')

  const results = products
    .filter(
      (p) =>
        (!price || prices[price](p.price)) && (!inStock || p.inStock) && (!onSale || (p.previousPrice ?? 0) > p.price),
    )
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price
      if (sort === 'high') return b.price - a.price
      if (sort === 'newest') return b.listedAt.localeCompare(a.listedAt)
      return Number(b.featured ?? false) - Number(a.featured ?? false)
    })

  function clear() {
    setPrice('')
    setInStock(false)
    setOnSale(false)
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
      <aside aria-label="Filters" className="flex flex-col gap-6 lg:self-start">
        <nav aria-label="Categories" className="flex flex-col gap-3">
          <h2 className="eyebrow font-sans">Category</h2>
          <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:gap-1">
            {[{ slug: '', shortName: 'All products' }, ...categories].map((c) => {
              const current = c.slug === active
              return (
                <li key={c.slug || 'all'} className="shrink-0">
                  <Link
                    href={c.slug ? `/shop/${c.slug}` : '/shop'}
                    scroll={false}
                    aria-current={current ? 'page' : undefined}
                    className={cn(
                      'block rounded-full border px-4 py-2 text-sm transition-colors lg:rounded-md lg:border-0 lg:px-3',
                      current ? 'border-foreground bg-foreground text-background lg:bg-muted lg:font-medium lg:text-foreground' : 'border-border hover:bg-muted',
                    )}
                  >
                    {c.shortName}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm lg:flex-col lg:items-start">
          <select aria-label="Price" value={price} onChange={(e) => setPrice(e.target.value)} className={cn(control, 'lg:w-full')}>
            <option value="">Any price</option>
            {Object.keys(prices).map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <label className="flex min-h-10 items-center gap-2">
            <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="size-4 accent-primary" />
            In stock only
          </label>
          <label className="flex min-h-10 items-center gap-2">
            <input type="checkbox" checked={onSale} onChange={(e) => setOnSale(e.target.checked)} className="size-4 accent-primary" />
            On sale
          </label>
        </div>
      </aside>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {results.length} {results.length === 1 ? 'product' : 'products'}
          </p>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value)} className={control}>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
        {results.length === 0 ? (
          <EmptyState
            title="Nothing matches these filters"
            description="Try another price range or clear your filters."
            action={
              <Button type="button" variant="outline" size="xl" onClick={clear}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
            {results.map((p) => (
              <li key={p.id} className="flex">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
