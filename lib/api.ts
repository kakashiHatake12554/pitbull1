import { shopArticles, shopCategories, shopProducts, shopPuppies } from '@/lib/db/site'
import type { Category, Product, Puppy } from '@/lib/types'

/** Data access layer. Every page reads through these functions. */

export async function getPuppies(): Promise<Puppy[]> {
  return shopPuppies()
}

export async function getPuppyBySlug(slug: string): Promise<Puppy | undefined> {
  return (await shopPuppies()).find((p) => p.slug === slug)
}

export async function getRelatedPuppies(slug: string, limit = 4): Promise<Puppy[]> {
  return (await shopPuppies()).filter((p) => p.slug !== slug && p.availability !== 'Adopted').slice(0, limit)
}

export async function getProducts(): Promise<Product[]> {
  return shopProducts()
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return (await shopProducts()).filter((p) => p.featured).slice(0, limit)
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return (await shopProducts()).find((p) => p.slug === slug)
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  return (await shopProducts()).filter((p) => p.category === slug)
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const products = await shopProducts()
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id)
  const others = products.filter((p) => p.category !== product.category && p.featured)
  return [...sameCategory, ...others].slice(0, limit)
}

export async function getCategories(): Promise<Category[]> {
  return shopCategories()
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  return (await shopCategories()).find((c) => c.slug === slug)
}

export async function getArticles() {
  return shopArticles()
}

export interface SearchEntry {
  type: 'Puppy' | 'Product'
  name: string
  href: string
  image: string
  meta: string
  keywords: string
}

export async function getSearchIndex(): Promise<SearchEntry[]> {
  const [products, puppies] = await Promise.all([shopProducts(), shopPuppies()])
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
      keywords: `${p.name} ${p.categoryName ?? ''}`.toLowerCase(),
    })),
  ]
}
