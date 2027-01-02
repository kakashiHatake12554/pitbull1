export type PuppySex = 'Male' | 'Female'
export type PuppyAvailability = 'Available' | 'Reserved' | 'Adopted'

export interface ImageAsset {
  src: string
  alt: string
}

export interface Puppy {
  id: string
  slug: string
  name: string
  breed: 'American Pit Bull Terrier'
  description: string
  ageWeeks?: number
  sex?: PuppySex
  adoptionFee?: number
  availability: PuppyAvailability
  coatColor?: string
  eyeColor?: string
  personality?: string[]
  listedAt: string
  images: ImageAsset[]
}

export type CategorySlug = string

export interface Category {
  slug: CategorySlug
  name: string
  shortName: string
  description: string
  image: ImageAsset
}

export interface ProductOption {
  name: string
  values: string[]
}

export interface Article {
  slug: string
  title: string
  tag: string
  excerpt: string
  image: string
  body: string[]
}

export interface Product {
  categoryName?: string
  id: string
  slug: string
  name: string
  description: string
  details?: string[]
  price: number
  previousPrice?: number
  category: CategorySlug
  images: ImageAsset[]
  inStock: boolean
  featured?: boolean
  options?: ProductOption[]
  listedAt: string
}

export interface CartItem {
  key: string
  productId: string
  slug: string
  name: string
  image: ImageAsset
  unitPrice: number
  quantity: number
  selectedOptions: Record<string, string>
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqGroup {
  id: string
  title: string
  items: FaqItem[]
}

export interface NavLink {
  label: string
  href: string
}
