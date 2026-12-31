import Image from 'next/image'
import Link from 'next/link'
import type { Category } from '@/lib/types'

export function ShopCategories({ categories }: { categories: Category[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
      {categories.map((c) => (
        <li key={c.slug}>
          <Link href={`/shop/${c.slug}`} className="group flex flex-col gap-3">
            <div className="relative aspect-square overflow-hidden rounded-md bg-muted">
              <Image src={c.image.src} alt="" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            </div>
            <span className="font-display text-xl font-semibold group-hover:underline group-hover:underline-offset-4">{c.shortName}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
