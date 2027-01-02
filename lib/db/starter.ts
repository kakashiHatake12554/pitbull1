import { categories } from '@/data/categories'
import { articles } from '@/data/journal'
import { products } from '@/data/products'
import { puppies } from '@/data/puppies'
import type { Row } from './types'

const str = (v: unknown) => (v === undefined || v === null ? '' : String(v))

/** The content the site shipped with, in the shape the admin edits. */
export function starterRows(): Record<string, Row[]> {
  const images = [...puppies.flatMap((p) => p.images), ...products.flatMap((p) => p.images), ...categories.map((c) => c.image), ...articles.map((a) => ({ src: a.image, alt: a.title }))]
  return {
    puppies: puppies.map((p) => ({ id: p.id, slug: p.slug, name: p.name, sex: str(p.sex), ageWeeks: str(p.ageWeeks), adoptionFee: str(p.adoptionFee), availability: p.availability, coatColor: str(p.coatColor), eyeColor: str(p.eyeColor), personality: (p.personality ?? []).join(', '), description: p.description, image: p.images[0]?.src ?? '', image2: p.images[1]?.src ?? '', image3: p.images[2]?.src ?? '', listedAt: p.listedAt, state: 'Published' })),
    products: products.map((p) => ({ id: p.id, slug: p.slug, name: p.name, category: p.category, price: str(p.price), previousPrice: str(p.previousPrice), stock: p.inStock ? '10' : '0', variants: (p.options ?? []).map((o) => `${o.name}: ${o.values.join(', ')}`).join('\n'), description: p.description, details: (p.details ?? []).join('\n'), featured: p.featured ? 'Yes' : 'No', image: p.images[0]?.src ?? '', image2: p.images[1]?.src ?? '', listedAt: p.listedAt, state: 'Published' })),
    categories: categories.map((c) => ({ id: c.slug, slug: c.slug, name: c.name, shortName: c.shortName, description: c.description, image: c.image.src })),
    journal: articles.map((a) => ({ id: a.slug, slug: a.slug, title: a.title, tag: a.tag, excerpt: a.excerpt, body: a.body.join('\n\n'), image: a.image, state: 'Published' })),
    media: [...new Map(images.map((i) => [i.src, i])).values()].map((i) => ({ id: i.src.replaceAll('/', '_'), name: i.src.split('/').pop()!, image: i.src, alt: i.alt })),
  }
}
