import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/layout/page-header'
import { ShopBrowser } from '@/components/shop/shop-browser'
import { getCategories, getCategoryBySlug, getProductsByCategory } from '@/lib/api'

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const cat = await getCategoryBySlug(category)
  if (!cat) return { title: 'Category not found' }
  return {
    title: `${cat.name} for American Pit Bull Terriers`,
    description: cat.description,
    alternates: { canonical: `/shop/${cat.slug}` },
    openGraph: { title: cat.name, description: cat.description, url: `/shop/${cat.slug}`, images: [cat.image.src] },
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const cat = await getCategoryBySlug(category)
  if (!cat) notFound()
  const [products, categories] = await Promise.all([getProductsByCategory(cat.slug), getCategories()])

  return (
    <>
      <PageHeader eyebrow="The shop" title={cat.name} description={cat.description} crumbs={[{ label: 'Shop', href: '/shop' }, { label: cat.name }]} />
      <div className="container-page py-10 md:py-16">
        <ShopBrowser key={cat.slug} products={products} categories={categories} active={cat.slug} />
      </div>
    </>
  )
}
