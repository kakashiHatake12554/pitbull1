import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/layout/page-header'
import { getArticles } from '@/lib/api'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const a = (await getArticles()).find((x) => x.slug === slug)
  return a ? { title: a.title, description: a.excerpt } : { title: 'Article not found' }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const a = (await getArticles()).find((x) => x.slug === slug)
  if (!a) notFound()
  return (
    <>
      <PageHeader eyebrow={a.tag} title={a.title} description={a.excerpt} crumbs={[{ label: 'Journal', href: '/journal' }, { label: a.title }]} />
      <article className="container-page py-12 md:py-16">
        <div className="mx-auto flex max-w-3xl flex-col gap-5">
          <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-muted">
            <Image src={a.image} alt="" fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          {a.body.map((p) => (
            <p key={p} className="leading-relaxed">{p}</p>
          ))}
        </div>
      </article>
    </>
  )
}
