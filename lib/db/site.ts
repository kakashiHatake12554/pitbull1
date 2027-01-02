import 'server-only'
import { cache } from 'react'
import { siteConfig } from '@/data/site'
import { get, list } from './records'
import type { Category, Product, Puppy, Article } from '@/lib/types'
import type { Row } from './types'

const s = (v: unknown) => String(v ?? '')
const num = (v: unknown) => (s(v).trim() === '' ? undefined : Number(v))
const lines = (v: unknown) => s(v).split('\n').map((x) => x.trim()).filter(Boolean)
const images = (r: Row, alt: string) => {
  const found = [r.image, r.image2, r.image3].map(s).filter(Boolean).map((src) => ({ src, alt }))
  return found.length ? found : [{ src: '/placeholder.svg', alt }]
}
const visible = async (collection: string) => (await list(collection)).filter((r) => !r.trashed && r.state !== 'Draft')

export const shopCategories = cache(async (): Promise<Category[]> =>
  (await visible('categories')).map((r) => ({ slug: s(r.slug), name: s(r.name), shortName: s(r.shortName) || s(r.name), description: s(r.description), image: images(r, s(r.name))[0] })),
)

export const shopProducts = cache(async (): Promise<Product[]> => {
  const categories = await shopCategories()
  return (await visible('products')).map((r) => ({
    id: r.id, slug: s(r.slug), name: s(r.name), description: s(r.description), details: lines(r.details),
    price: Number(r.price), previousPrice: num(r.previousPrice), category: s(r.category),
    categoryName: categories.find((c) => c.slug === r.category)?.name ?? 'Accessories',
    images: images(r, s(r.name)), inStock: Number(r.stock) > 0, featured: r.featured === 'Yes',
    options: lines(r.variants).map((line) => {
      const [name, values = ''] = line.split(':')
      return { name: name.trim(), values: values.split(',').map((v) => v.trim()).filter(Boolean) }
    }).filter((o) => o.name && o.values.length),
    listedAt: s(r.listedAt),
  }))
})

export const shopPuppies = cache(async (): Promise<Puppy[]> =>
  (await visible('puppies')).map((r) => ({
    id: r.id, slug: s(r.slug), name: s(r.name), breed: 'American Pit Bull Terrier' as const, description: s(r.description),
    ageWeeks: num(r.ageWeeks), sex: r.sex === 'Male' || r.sex === 'Female' ? r.sex : undefined, adoptionFee: num(r.adoptionFee),
    availability: (s(r.availability) || 'Available') as Puppy['availability'], coatColor: s(r.coatColor) || undefined, eyeColor: s(r.eyeColor) || undefined,
    personality: s(r.personality).split(',').map((v) => v.trim()).filter(Boolean), listedAt: s(r.listedAt), images: images(r, s(r.name)),
  })),
)

export const shopArticles = cache(async (): Promise<Article[]> =>
  (await visible('journal')).map((r) => ({ slug: s(r.slug), title: s(r.title), tag: s(r.tag), excerpt: s(r.excerpt), image: images(r, s(r.title))[0].src, body: s(r.body).split(/\n\s*\n/).filter(Boolean) })),
)

export const approvedReviews = cache(async (productId: string) =>
  (await list('reviews')).filter((r) => !r.trashed && r.progress === 'Approved' && r.product === productId).map((r) => ({ id: r.id, name: s(r.name), rating: Number(r.rating), text: s(r.text) })),
)

export const contactDetails = cache(async () => {
  const r = await get('settings', 'contact')
  return { email: s(r?.email), phone: s(r?.phone), address: s(r?.address), hours: s(r?.hours), area: s(r?.area), instagram: s(r?.instagram), facebook: s(r?.facebook), youtube: s(r?.youtube) }
})

export const contentDefaults = {
  announcement: siteConfig.announcement.text,
  heroTitle: 'Loyal dogs deserve a good start.',
  heroText: 'Meet our American Pit Bull Terrier puppies, and shop sturdy essentials for every stage of their lives.',
  about: '',
}

export const siteContent = cache(async () => {
  const r = await get('settings', 'content')
  return Object.fromEntries(Object.entries(contentDefaults).map(([key, fallback]) => [key, r ? s(r[key]) || fallback : fallback])) as typeof contentDefaults
})
