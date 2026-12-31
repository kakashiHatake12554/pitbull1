import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { puppies } from '@/data/puppies'
import type { Category, Product, Puppy } from '@/lib/types'

/**
 * Data access layer.
 * Every page reads through these async functions, so the local demonstration
 * data can later be swapped for real API calls without touching components.
 */

export async function getPuppies(): Promise<Puppy[]> {
  return puppies
}

export async function getPuppyBySlug(slug: string): Promise<Puppy | undefined> {
  return puppies.find((p) => p.slug === slug)
}

export async function getRelatedPuppies(slug: string, limit = 4): Promise<Puppy[]> {
  return puppies.filter((p) => p.slug !== slug && p.availability !== 'Adopted').slice(0, limit)
}

export async function getProducts(): Promise<Product[]> {
  return products
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return products.filter((p) => p.featured).slice(0, limit)
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug)
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  return products.filter((p) => p.category === slug)
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id)
  const others = products.filter((p) => p.category !== product.category && p.featured)
  return [...sameCategory, ...others].slice(0, limit)
}

export async function getCategories(): Promise<Category[]> {
  return categories
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export { getCategoryName } from '@/data/categories'

export interface SearchEntry {
  type: 'Puppy' | 'Product'
  name: string
  href: string
  image: string
  meta: string
  keywords: string
}

export async function getSearchIndex(): Promise<SearchEntry[]> {
  return [
    ...puppies.map((p) => ({
      type: 'Puppy' as const,
      name: p.name,
      href: `/puppies/${p.slug}`,
      image: p.images[0].src,
      meta: [p.sex, p.availability].filter(Boolean).join(' · '),
      keywords: [p.name, p.coatColor, p.sex, ...(p.personality ?? [])].join(' ').toLowerCase(),
    })),
    ...products.map((p) => ({
      type: 'Product' as const,
      name: p.name,
      href: `/products/${p.slug}`,
      image: p.images[0].src,
      meta: `$${p.price.toFixed(2)}`,
      keywords: `${p.name} ${categories.find((c) => c.slug === p.category)?.name ?? ''}`.toLowerCase(),
    })),
  ]
}
