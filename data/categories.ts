import type { Category } from '@/lib/types'

export function getCategoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? 'Accessories'
}

export const categories: Category[] = [
  {
    slug: 'collars-leashes',
    name: 'Collars & Leashes',
    shortName: 'Collars & Leashes',
    description: 'Sturdy everyday collars and leashes made for strong, confident walkers.',
    image: { src: '/images/products/leather-collar.jpg', alt: 'Tan leather dog collar with brass buckle' },
  },
  {
    slug: 'harnesses',
    name: 'Harnesses',
    shortName: 'Harnesses',
    description: 'Comfortable, secure harnesses for puppies in training and adult dogs alike.',
    image: { src: '/images/products/no-pull-harness.jpg', alt: 'Slate blue padded dog harness' },
  },
  {
    slug: 'toys',
    name: 'Toys',
    shortName: 'Toys',
    description: 'Durable chew toys and tug ropes chosen for powerful jaws and playful minds.',
    image: { src: '/images/products/rope-tug.jpg', alt: 'Cotton rope tug toy' },
  },
  {
    slug: 'beds',
    name: 'Beds & Blankets',
    shortName: 'Beds',
    description: 'Supportive beds and cozy blankets for well-earned rest.',
    image: { src: '/images/products/bolster-bed.jpg', alt: 'Charcoal bolster dog bed' },
  },
  {
    slug: 'feeding',
    name: 'Food & Feeding Accessories',
    shortName: 'Food & Feeding',
    description: 'Bowls, feeders and mealtime essentials that make feeding simple.',
    image: { src: '/images/products/bowl-set.jpg', alt: 'Stainless steel bowls in a wooden stand' },
  },
  {
    slug: 'grooming',
    name: 'Grooming Products',
    shortName: 'Grooming',
    description: 'Brushes and mitts to keep short coats clean and glossy.',
    image: { src: '/images/products/bristle-brush.jpg', alt: 'Wooden grooming brush with natural bristles' },
  },
  {
    slug: 'clothing',
    name: 'Puppy Clothing',
    shortName: 'Clothing',
    description: 'Sweaters and jackets for cooler days and wet walks.',
    image: { src: '/images/products/knit-sweater.jpg', alt: 'Oatmeal cable-knit dog sweater' },
  },
  {
    slug: 'health-hygiene',
    name: 'Health & Hygiene',
    shortName: 'Health & Hygiene',
    description: 'Everyday hygiene essentials for tidy walks and clean paws.',
    image: { src: '/images/products/waste-bag-dispenser.jpg', alt: 'Leather waste bag dispenser pouch' },
  },
  {
    slug: 'training',
    name: 'Training Accessories',
    shortName: 'Training',
    description: 'Clickers, pouches and tools that support positive, consistent training.',
    image: { src: '/images/products/treat-pouch.jpg', alt: 'Slate blue canvas treat pouch' },
  },
  {
    slug: 'travel',
    name: 'Travel Accessories',
    shortName: 'Travel',
    description: 'Practical gear for car rides, day trips and adventures together.',
    image: { src: '/images/products/travel-bottle.jpg', alt: 'Portable dog travel water bottle' },
  },
]
